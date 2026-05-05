const http = require("http");
const fs = require("fs");
const path = require("path");
const { historySystemPrompt, createHistoryUserPrompt } = require("./data/history-prompt");
const { pickHistoryFallbackTask } = require("./data/history-fallbacks");

// Environment setup
// Read local secrets from .env so API keys stay out of source code.
function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) {
    return;
  }

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      return;
    }

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) {
      return;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  });
}

loadEnvFile();

// App configuration
// These values control the local server, AI provider connection, and persistence location.
const PORT = Number(process.env.PORT || 3000);
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "";
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";
const OPENROUTER_APP_URL = process.env.OPENROUTER_APP_URL || "http://localhost:3000";
const OPENROUTER_APP_TITLE = process.env.OPENROUTER_APP_TITLE || "Tibetan Kids Learning";
const USE_AI_HISTORY = process.env.USE_AI_HISTORY === "true";
const ROOT = __dirname;
const STORAGE_DIR = path.join(ROOT, "data", "runtime");
const STORAGE_FILE = path.join(STORAGE_DIR, "activity-log.json");
const ALPHABET_AUDIO_FILE = path.join(ROOT, "media", "alphabet-audio.mp3");
const historyCategoryLabels = {
  geography: "Tibet geography",
  history: "Tibet history",
  culture: "Tibet culture",
  traditions: "Tibetan traditions"
};

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4"
};

// Response helpers
// Shared helpers keep the route handlers shorter and easier to read.
function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    request.on("error", reject);
  });
}

function sendFile(response, filePath) {
  fs.readFile(filePath, (error, buffer) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    response.writeHead(200, {
      "Content-Type": mimeTypes[extension] || "application/octet-stream"
    });
    response.end(buffer);
  });
}

function sendMediaFile(request, response, filePath) {
  fs.stat(filePath, (error, stats) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[extension] || "application/octet-stream";
    const range = request.headers.range;

    if (!range) {
      response.writeHead(200, {
        "Content-Type": contentType,
        "Content-Length": stats.size,
        "Accept-Ranges": "bytes"
      });
      fs.createReadStream(filePath).pipe(response);
      return;
    }

    const match = range.match(/bytes=(\d*)-(\d*)/);
    if (!match) {
      response.writeHead(416, { "Content-Range": `bytes */${stats.size}` });
      response.end();
      return;
    }

    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Number(match[2]) : stats.size - 1;
    const safeStart = Math.max(0, Math.min(start, stats.size - 1));
    const safeEnd = Math.max(safeStart, Math.min(end, stats.size - 1));

    response.writeHead(206, {
      "Content-Type": contentType,
      "Content-Length": safeEnd - safeStart + 1,
      "Content-Range": `bytes ${safeStart}-${safeEnd}/${stats.size}`,
      "Accept-Ranges": "bytes"
    });
    fs.createReadStream(filePath, { start: safeStart, end: safeEnd }).pipe(response);
  });
}

// Persistence helpers
// The MVP saves simple session data to a local JSON file.
function ensureStorage() {
  if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
  }

  if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(
      STORAGE_FILE,
      JSON.stringify({ sessions: [], historyTasks: [], events: [] }, null, 2),
      "utf8"
    );
  }
}

function readStorage() {
  ensureStorage();
  return JSON.parse(fs.readFileSync(STORAGE_FILE, "utf8"));
}

function writeStorage(payload) {
  ensureStorage();
  fs.writeFileSync(STORAGE_FILE, JSON.stringify(payload, null, 2), "utf8");
}

function logEvent(type, payload) {
  const storage = readStorage();
  storage.events.push({
    type,
    payload,
    createdAt: new Date().toISOString()
  });
  writeStorage(storage);
}

function rememberHistoryTask(result) {
  const storage = readStorage();
  storage.historyTasks.push({
    ...result,
    createdAt: new Date().toISOString()
  });
  writeStorage(storage);
}

// Static file serving
// This serves the frontend files for the local app.
function serveFile(requestPath, response) {
  const pathname = new URL(requestPath || "/", "http://localhost").pathname;
  const normalized = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const filePath = path.join(ROOT, normalized);
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(path.resolve(ROOT))) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  sendFile(response, resolved);
}

const historyTaskSchema = {
  type: "object",
  additionalProperties: false,
  required: ["title", "fact", "question", "options", "answer"],
  properties: {
    title: { type: "string" },
    fact: { type: "string" },
    question: { type: "string" },
    options: {
      type: "array",
      minItems: 4,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["english"],
        properties: {
          english: { type: "string" }
        }
      }
    },
    answer: { type: "string" }
  }
};

function parseJsonFromModel(text) {
  const trimmed = String(text || "").trim();
  const fencedMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : trimmed;
  return JSON.parse(candidate);
}

function getResponseText(payload) {
  if (typeof payload.output_text === "string") {
    return payload.output_text;
  }

  const message = Array.isArray(payload.output)
    ? payload.output.find((item) => item.type === "message")
    : null;
  const textItem = message && Array.isArray(message.content)
    ? message.content.find((item) => item.type === "output_text")
    : null;
  return textItem ? textItem.text : "";
}

function normalizeHistoryCategory(category) {
  const key = String(category || "").trim().toLowerCase();
  return historyCategoryLabels[key] ? key : "history";
}

function validateHistoryTask(task, sourceTask = null) {
  if (!task || typeof task !== "object") {
    throw new Error("History task must be an object");
  }

  const normalized = {
    title: String(task.title || "").trim(),
    fact: String(task.fact || "").trim(),
    question: String(task.question || "").trim(),
    options: Array.isArray(task.options)
      ? task.options.map((option) => {
        if (typeof option === "string") {
          return { english: option.trim() };
        }
        return {
          english: String(option.english || "").trim()
        };
      })
      : [],
    answer: String(task.answer || "").trim()
  };

  if (
    !normalized.title ||
    !normalized.fact ||
    !normalized.question
  ) {
    throw new Error("History task is missing text fields");
  }

  if (normalized.options.length !== 4 || normalized.options.some((option) => !option.english)) {
    throw new Error("History task must include four options");
  }

  if (!normalized.options.some((option) => option.english === normalized.answer)) {
    throw new Error("History answer must exactly match one option");
  }

  if (sourceTask && normalized.answer !== sourceTask.answer) {
    throw new Error("History answer changed from approved source");
  }

  const taskText = [
    normalized.title,
    normalized.fact,
    normalized.question,
    normalized.answer,
    ...normalized.options.map((option) => option.english)
  ].join(" ").toLowerCase();

  if (
    taskText.includes("tsampa") &&
    /made\s+(from|of|with)\s+potato|potato\s+flour/.test(taskText) &&
    !/not\s+potato|not\s+made\s+(from|of|with)\s+potato/.test(taskText)
  ) {
    throw new Error("Rejected incorrect tsampa and potato claim");
  }

  return normalized;
}

// AI integration
// This route asks a configured AI provider for a short child-friendly fact and quiz question.
async function createHistoryTaskWithOpenAI(category, sourceTask) {
  if (!OPENAI_API_KEY) {
    return null;
  }
  const prompt = createHistoryUserPrompt(historyCategoryLabels[category], sourceTask);

  const apiResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      instructions: historySystemPrompt,
      input: prompt,
      text: {
        format: {
          type: "json_schema",
          name: "history_task",
          strict: true,
          schema: historyTaskSchema
        }
      }
    })
  });

  if (!apiResponse.ok) {
    throw new Error(`OpenAI request failed with ${apiResponse.status}`);
  }

  const payload = await apiResponse.json();
  return {
    task: validateHistoryTask(parseJsonFromModel(getResponseText(payload)), sourceTask),
    source: "openai"
  };
}

async function createHistoryTaskWithOpenRouter(category, sourceTask) {
  if (!OPENROUTER_API_KEY) {
    return null;
  }
  const prompt = createHistoryUserPrompt(historyCategoryLabels[category], sourceTask);

  const apiResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": OPENROUTER_APP_URL,
      "X-OpenRouter-Title": OPENROUTER_APP_TITLE
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        {
          role: "system",
          content: historySystemPrompt
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  if (!apiResponse.ok) {
    throw new Error(`OpenRouter request failed with ${apiResponse.status}`);
  }

  const payload = await apiResponse.json();
  const content = payload.choices && payload.choices[0] && payload.choices[0].message
    ? payload.choices[0].message.content
    : "";
  return {
    task: validateHistoryTask(parseJsonFromModel(content), sourceTask),
    source: "openrouter"
  };
}

async function createHistoryTask(category) {
  const sourceTask = pickHistoryFallbackTask(category);
  if (!USE_AI_HISTORY || (!OPENAI_API_KEY && !OPENROUTER_API_KEY)) {
    return { task: sourceTask, source: "fallback", category };
  }

  const openAiResult = await createHistoryTaskWithOpenAI(category, sourceTask);
  if (openAiResult) {
    return { ...openAiResult, category };
  }

  const openRouterResult = await createHistoryTaskWithOpenRouter(category, sourceTask);
  if (openRouterResult) {
    return { ...openRouterResult, category };
  }

  return { task: sourceTask, source: "fallback", category };
}

// Route handlers
// Each API block handles one part of the application behavior.
const server = http.createServer((request, response) => {
  if (request.method === "GET" && request.url === "/media/alphabet-audio.mp3") {
    sendMediaFile(request, response, ALPHABET_AUDIO_FILE);
    return;
  }

  if (request.method === "POST" && request.url === "/api/history-task") {
    readJsonBody(request)
      .then(async (payload) => {
        const category = normalizeHistoryCategory(payload.category);
        try {
          const result = await createHistoryTask(category);
          logEvent("history_task_generated", result);
          rememberHistoryTask(result);
          sendJson(response, 200, result);
        } catch (error) {
          const fallback = { task: pickHistoryFallbackTask(category), source: "fallback", category };
          logEvent("history_task_generated", fallback);
          rememberHistoryTask(fallback);
          sendJson(response, 200, fallback);
        }
      })
      .catch(() => {
        sendJson(response, 400, { error: "Invalid history task payload" });
      });
    return;
  }

  if (request.method === "POST" && request.url === "/api/progress") {
    readJsonBody(request)
      .then((payload) => {
        const storage = readStorage();
        storage.sessions.push({
          ...payload,
          createdAt: new Date().toISOString()
        });
        writeStorage(storage);
        sendJson(response, 200, { ok: true });
      })
      .catch(() => {
        sendJson(response, 400, { ok: false, error: "Invalid progress payload" });
      });
    return;
  }

  if (request.method === "GET" && request.url === "/api/progress") {
    const storage = readStorage();
    sendJson(response, 200, storage);
    return;
  }

  if (request.method === "GET" && request.url === "/api/health") {
    sendJson(response, 200, {
      ok: true,
      llmConfigured: Boolean(OPENAI_API_KEY || OPENROUTER_API_KEY),
      provider: USE_AI_HISTORY && OPENAI_API_KEY ? "openai" : USE_AI_HISTORY && OPENROUTER_API_KEY ? "openrouter" : "fallback",
      model: USE_AI_HISTORY && OPENAI_API_KEY ? OPENAI_MODEL : USE_AI_HISTORY && OPENROUTER_API_KEY ? OPENROUTER_MODEL : null
    });
    return;
  }

  serveFile(request.url || "/", response);
});

// Server startup
// Start the local app server for browser use and live demos.
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
