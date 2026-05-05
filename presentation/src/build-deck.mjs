import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const runtimePackage =
  "C:/Users/yiwon/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/package.json";
const requireFromRuntime = createRequire(runtimePackage);
const artifact = await import(pathToFileURL(requireFromRuntime.resolve("@oai/artifact-tool")).href);

const {
  Presentation,
  PresentationFile,
  row,
  column,
  grid,
  panel,
  text,
  image,
  shape,
  rule,
  fill,
  fixed,
  wrap,
  hug,
  fr,
  auto,
} = artifact;

const ROOT = "C:/Users/yiwon/Desktop/tibetan-kids-learning";
const OUT = `${ROOT}/presentation/output`;
const PREVIEW = `${ROOT}/presentation/previews`;
await mkdir(OUT, { recursive: true });
await mkdir(PREVIEW, { recursive: true });

const logoPath = `${ROOT}/assets/brand-logo.png`;
const screenshotPath = `${ROOT}/presentation-app-screenshot.png`;
const logoDataUrl = `data:image/png;base64,${(await readFile(logoPath)).toString("base64")}`;
const screenshotDataUrl = `data:image/png;base64,${(await readFile(screenshotPath)).toString("base64")}`;

const colors = {
  ink: "#203321",
  muted: "#62745F",
  leaf: "#58CC02",
  leafDark: "#2F7F16",
  sky: "#1CB0F6",
  navy: "#071322",
  cream: "#FFF9DE",
  pale: "#F3F9E7",
  line: "#D5E6AC",
  gold: "#FFD54F",
  white: "#FFFFFF",
  coral: "#FF6F61",
};

const titleStyle = { fontFace: "Trebuchet MS", fontSize: 64, bold: true, color: colors.ink };
const subtitleStyle = { fontFace: "Trebuchet MS", fontSize: 30, color: colors.muted };
const kickerStyle = {
  fontFace: "Trebuchet MS",
  fontSize: 18,
  bold: true,
  color: colors.leafDark,
  letterSpacing: 0,
};
const bodyStyle = { fontFace: "Trebuchet MS", fontSize: 29, color: colors.ink };
const smallStyle = { fontFace: "Trebuchet MS", fontSize: 21, color: colors.muted };

const presentation = Presentation.create({
  slideSize: { width: 1920, height: 1080 },
});

function addSlide(bg = colors.pale) {
  const slide = presentation.slides.add();
  return slide;
}

function slideRoot(children, bg = colors.pale, padding = { x: 96, y: 72 }) {
  return panel(
    { name: "slide-bg", width: fill, height: fill, fill: bg },
    column({ name: "slide-root", width: fill, height: fill, padding, gap: 34 }, children),
  );
}

function titleStack(kicker, title, subtitle, color = colors.ink) {
  return column({ name: "title-stack", width: fill, height: hug, gap: 14 }, [
    text(kicker.toUpperCase(), {
      name: "kicker",
      width: fill,
      height: hug,
      style: { ...kickerStyle, color: color === colors.white ? colors.gold : colors.leafDark },
    }),
    text(title, {
      name: "slide-title",
      width: wrap(1480),
      height: fixed(158),
      style: { ...titleStyle, fontSize: 60, color },
    }),
    subtitle
      ? text(subtitle, {
          name: "slide-subtitle",
          width: wrap(1240),
          height: fixed(92),
          style: { ...subtitleStyle, color: color === colors.white ? "#DDECD8" : colors.muted },
        })
      : rule({ name: "title-rule", width: fixed(180), stroke: colors.gold, weight: 6 }),
  ]);
}

function chip(label, fillColor = colors.white, color = colors.ink) {
  return panel(
    {
      name: `chip-${label}`.replace(/\s+/g, "-").toLowerCase(),
      width: fixed(230),
      height: hug,
      padding: { x: 24, y: 12 },
      fill: fillColor,
      line: { color: colors.line, width: 2 },
      borderRadius: "rounded-full",
    },
    text(label, {
      name: `chip-text-${label}`.replace(/\s+/g, "-").toLowerCase(),
      width: fill,
      height: hug,
      style: { fontFace: "Trebuchet MS", fontSize: 20, bold: true, color },
    }),
  );
}

function bigBeat(number, label, copy, accent = colors.leaf, tone = "light") {
  const labelColor = tone === "dark" ? colors.white : colors.ink;
  const copyColor = tone === "dark" ? "#DDECD8" : colors.muted;
  return row({ name: `beat-${number}`, width: fill, height: hug, gap: 26, align: "center" }, [
    panel(
      {
        name: `beat-dot-${number}`,
        width: fixed(88),
        height: fixed(88),
        fill: accent,
        borderRadius: "rounded-full",
        align: "center",
        justify: "center",
      },
      text(String(number), {
        name: `beat-num-${number}`,
        width: hug,
        height: hug,
        style: { fontFace: "Trebuchet MS", fontSize: 34, bold: true, color: colors.white },
      }),
    ),
    column({ name: `beat-copy-${number}`, width: fill, height: hug, gap: 8 }, [
      text(label, {
        name: `beat-label-${number}`,
        width: fill,
        height: hug,
        style: { fontFace: "Trebuchet MS", fontSize: 34, bold: true, color: labelColor },
      }),
      text(copy, {
        name: `beat-text-${number}`,
        width: wrap(1040),
        height: hug,
        style: { ...smallStyle, color: copyColor },
      }),
    ]),
  ]);
}

// 1. Cover
{
  const slide = addSlide(colors.navy);
  slide.compose(
    panel(
      { name: "cover-bg", width: fill, height: fill, fill: colors.navy },
      grid(
        {
          name: "cover-root",
          width: fill,
          height: fill,
          columns: [fr(1.1), fr(0.75)],
          rows: [fr(1), auto],
          padding: { x: 108, y: 78 },
          columnGap: 64,
          rowGap: 28,
          alignItems: "center",
        },
        [
          column({ name: "cover-copy", width: fill, height: hug, gap: 14 }, [
            text("Tibetan", {
              name: "cover-title-line-1",
              width: fill,
              height: fixed(74),
              style: { fontFace: "Trebuchet MS", fontSize: 64, bold: true, color: colors.white },
            }),
            text("Kids", {
              name: "cover-title-line-2",
              width: fill,
              height: fixed(74),
              style: { fontFace: "Trebuchet MS", fontSize: 64, bold: true, color: colors.white },
            }),
            text("Learning", {
              name: "cover-title-line-3",
              width: fill,
              height: fixed(74),
              style: { fontFace: "Trebuchet MS", fontSize: 64, bold: true, color: colors.white },
            }),
            text("Learn first. Check after.", {
              name: "cover-promise",
              width: wrap(760),
              height: hug,
              style: { fontFace: "Trebuchet MS", fontSize: 38, bold: true, color: colors.gold },
            }),
            text("A two-minute presentation for a child-friendly Tibetan language and culture app.", {
              name: "cover-subtitle",
              width: wrap(850),
              height: hug,
              style: { fontFace: "Trebuchet MS", fontSize: 28, color: "#DDECD8" },
            }),
          ]),
          panel(
            {
              name: "logo-stage",
              width: fill,
              height: fixed(650),
              fill: colors.white,
              line: { color: "#E4F2C6", width: 4 },
              borderRadius: 32,
              align: "center",
              justify: "center",
              padding: 58,
            },
            image({
              name: "brand-logo",
              dataUrl: logoDataUrl,
              width: fill,
              height: fill,
              fit: "contain",
              alt: "Tibetan Kids Learning logo",
            }),
          ),
          row({ name: "cover-tags", columnSpan: 2, width: fill, height: hug, gap: 16 }, [
            chip("Ages 4-12", "#143119", colors.white),
            chip("15 beginner lessons", "#143119", colors.white),
            chip("AI history", "#143119", colors.white),
          ]),
        ],
      ),
    ),
    { frame: { left: 0, top: 0, width: 1920, height: 1080 }, baseUnit: 8 },
  );
  slide.speakerNotes.setText(
    "Tibetan Kids Learning is a child-friendly app for learning Tibetan basics and culture. The idea is simple: teach first, then check understanding in a playful way.",
  );
}

// 2. Problem
{
  const slide = addSlide();
  slide.compose(
    slideRoot([
      titleStack(
        "The problem",
        "Beginner Tibetan learning tools are often too serious for kids.",
        "For diaspora families and community teachers, the first step needs to feel welcoming, guided, and repeatable.",
      ),
      row({ name: "problem-row", width: fill, height: fill, gap: 44, align: "center" }, [
        column({ name: "problem-copy", width: fill, height: hug, gap: 24 }, [
          bigBeat(1, "Too academic", "Many resources assume older learners or classroom-style reading.", colors.coral),
          bigBeat(2, "Not interactive enough", "Young learners need feedback, rhythm, and visible progress.", colors.sky),
          bigBeat(3, "Culture gets separated", "Language practice works better when culture stays close by.", colors.leaf),
        ]),
        panel(
          {
            name: "problem-emphasis",
            width: fixed(500),
            height: fixed(500),
            fill: colors.cream,
            line: { color: colors.gold, width: 4 },
            borderRadius: "rounded-full",
            align: "center",
            justify: "center",
            padding: 52,
          },
          text("The MVP makes the first lesson feel small, safe, and winnable.", {
            name: "problem-circle-text",
            width: wrap(360),
            height: hug,
            style: { fontFace: "Trebuchet MS", fontSize: 42, bold: true, color: colors.ink },
          }),
        ),
      ]),
    ]),
    { frame: { left: 0, top: 0, width: 1920, height: 1080 }, baseUnit: 8 },
  );
  slide.speakerNotes.setText(
    "The pain point is access. Kids may have resources around them, but those resources can be too academic, too text-heavy, or disconnected from culture. This app focuses on the first mile.",
  );
}

// 3. Product
{
  const slide = addSlide();
  slide.compose(
    slideRoot([
      titleStack("The product", "Guided lessons, playful checks.", "The child sees learning cards before quiz questions appear."),
      grid(
        {
          name: "product-grid",
          width: fill,
          height: fill,
          columns: [fixed(430), fr(1)],
          columnGap: 70,
          alignItems: "center",
        },
        [
          panel(
            {
              name: "phone-frame",
              width: fixed(430),
              height: fixed(610),
              fill: colors.navy,
              borderRadius: 38,
              padding: 16,
              align: "center",
              justify: "center",
            },
            image({
              name: "app-screenshot",
              dataUrl: screenshotDataUrl,
              width: fill,
              height: fill,
              fit: "contain",
              alt: "App screenshot showing the lesson path and active lesson",
            }),
          ),
          column({ name: "product-beats", width: fill, height: hug, gap: 28 }, [
            bigBeat(1, "Learn cards first", "Each lesson starts by showing the sound, meaning, and prompt.", colors.leaf),
            bigBeat(2, "Tibetan-only checks", "Answer buttons strengthen visual recall instead of relying on English.", colors.sky),
            bigBeat(3, "Game feedback", "Hearts, stars, progress, and balloon-pop checks keep the loop light.", colors.gold),
          ]),
        ],
      ),
    ]),
    { frame: { left: 0, top: 0, width: 1920, height: 1080 }, baseUnit: 8 },
  );
  slide.speakerNotes.setText(
    "Here is the product. On the left is the lesson path. In the lesson area, the learner sees a card before being tested. Checks include choices, order practice, and balloon-pop moments.",
  );
}

// 4. Learning loop
{
  const slide = addSlide(colors.white);
  slide.compose(
    slideRoot(
      [
        titleStack("The learning loop", "The app keeps each step short.", "That makes the experience easier for children and easier to demo."),
        row({ name: "loop-row", width: fill, height: fill, gap: 20, align: "center", justify: "center" }, [
          ["Learn", "Letters, sounds, and meanings appear before any quiz.", colors.leaf],
          ["Check", "Short questions ask for recall right away.", colors.sky],
          ["Play", "Balloon pop and feedback make the check feel like a game.", colors.gold],
          ["Progress", "Hearts, stars, and lesson unlocking create momentum.", colors.coral],
        ].flatMap(([label, copy, accent], idx) => {
          const step = panel(
            {
              name: `loop-step-${idx + 1}`,
              width: fixed(320),
              height: fixed(400),
              fill: idx % 2 === 0 ? colors.pale : colors.cream,
              line: { color: accent, width: 4 },
              borderRadius: 28,
              padding: { x: 30, y: 34 },
              justify: "start",
            },
            column({ name: `loop-step-col-${idx + 1}`, width: fill, height: fill, gap: 18 }, [
              text(label, {
                name: `loop-step-title-${idx + 1}`,
                width: fill,
                height: hug,
                style: { fontFace: "Trebuchet MS", fontSize: 44, bold: true, color: colors.ink },
              }),
              rule({ name: `loop-rule-${idx + 1}`, width: fixed(88), stroke: accent, weight: 8 }),
              text(copy, {
                name: `loop-step-copy-${idx + 1}`,
                width: fill,
                height: hug,
                style: { fontFace: "Trebuchet MS", fontSize: 24, color: colors.muted },
              }),
            ]),
          );
          return idx < 3
            ? [
                step,
                text("->", {
                  name: `loop-arrow-${idx + 1}`,
                  width: fixed(42),
                  height: hug,
                  style: { fontFace: "Trebuchet MS", fontSize: 32, bold: true, color: colors.leafDark },
                }),
              ]
            : [step];
        }),
        ),
      ],
      colors.white,
    ),
    { frame: { left: 0, top: 0, width: 1920, height: 1080 }, baseUnit: 8 },
  );
  slide.speakerNotes.setText(
    "The core loop is learn, check, play, and progress. The MVP is intentionally not a giant course platform. It is a focused beginner pathway where each step is small enough for a child to finish.",
  );
}

// 5. AI and safety
{
  const slide = addSlide();
  slide.compose(
    slideRoot([
      titleStack(
        "AI with guardrails",
        "The curriculum stays reviewed; AI only powers the History Corner.",
        "That gives the app variety without making the language lessons unpredictable.",
      ),
      grid(
        {
          name: "ai-grid",
          width: fill,
          height: fill,
          columns: [fr(1), fr(1), fr(1)],
          columnGap: 34,
          alignItems: "stretch",
        },
        [
          panel(
            { name: "ai-card-1", width: fill, height: fill, fill: colors.white, line: { color: colors.line, width: 2 }, borderRadius: 26, padding: 34 },
            column({ name: "ai-card-1-col", width: fill, height: fill, gap: 20 }, [
              text("Static lessons", { name: "ai-card-1-title", width: fill, height: hug, style: { ...bodyStyle, bold: true } }),
              text("Alphabet, vowels, word building, stacked forms, and joined forms are local content.", {
                name: "ai-card-1-copy",
                width: fill,
                height: hug,
                style: smallStyle,
              }),
            ]),
          ),
          panel(
            { name: "ai-card-2", width: fill, height: fill, fill: colors.cream, line: { color: colors.gold, width: 3 }, borderRadius: 26, padding: 34 },
            column({ name: "ai-card-2-col", width: fill, height: fill, gap: 20 }, [
              text("Structured AI task", { name: "ai-card-2-title", width: fill, height: hug, style: { ...bodyStyle, bold: true } }),
              text("The model returns one child-friendly fact, one question, four choices, and JSON that fits the UI.", {
                name: "ai-card-2-copy",
                width: fill,
                height: hug,
                style: smallStyle,
              }),
            ]),
          ),
          panel(
            { name: "ai-card-3", width: fill, height: fill, fill: colors.white, line: { color: colors.line, width: 2 }, borderRadius: 26, padding: 34 },
            column({ name: "ai-card-3-col", width: fill, height: fill, gap: 20 }, [
              text("Reliable fallback", { name: "ai-card-3-title", width: fill, height: hug, style: { ...bodyStyle, bold: true } }),
              text("Reviewed local facts keep the demo usable offline, and activity is saved server-side.", {
                name: "ai-card-3-copy",
                width: fill,
                height: hug,
                style: smallStyle,
              }),
            ]),
          ),
        ],
      ),
    ]),
    { frame: { left: 0, top: 0, width: 1920, height: 1080 }, baseUnit: 8 },
  );
  slide.speakerNotes.setText(
    "The AI is deliberately constrained. The core curriculum is static and reviewed. AI is used only to create a tiny history or culture task, and there is fallback content for reliability.",
  );
}

// 6. Close
{
  const slide = addSlide(colors.navy);
  slide.compose(
    panel(
      { name: "close-bg", width: fill, height: fill, fill: colors.navy },
      column({ name: "close-root", width: fill, height: fill, padding: { x: 108, y: 78 }, gap: 42 }, [
        titleStack(
          "Why it matters",
          "A small app can make heritage language practice feel approachable.",
          "The MVP is ready to demo as a learning flow, an AI culture feature, and a lightweight progress logger.",
          colors.white,
        ),
        grid(
          {
            name: "close-grid",
            width: fill,
            height: fill,
            columns: [fr(1.1), fr(0.9)],
            columnGap: 60,
            alignItems: "center",
          },
          [
            column({ name: "close-proof", width: fill, height: hug, gap: 26 }, [
              bigBeat(1, "Cultural connection", "Language basics and history sit in the same kid-friendly space.", colors.leaf, "dark"),
              bigBeat(2, "Demo-ready MVP", "Lessons, checks, audio slicing, history tasks, and logging are implemented.", colors.sky, "dark"),
              bigBeat(3, "Clear next steps", "Add more reviewed audio, expand curriculum, and build a teacher view.", colors.gold, "dark"),
            ]),
            panel(
              {
                name: "demo-sequence",
                width: fill,
                height: fixed(510),
                fill: "#102818",
                line: { color: "#315F37", width: 2 },
                borderRadius: 28,
                padding: 38,
              },
              column({ name: "demo-sequence-col", width: fill, height: fill, gap: 22 }, [
                text("Live demo sequence", {
                  name: "demo-title",
                  width: fill,
                  height: hug,
                  style: { fontFace: "Trebuchet MS", fontSize: 34, bold: true, color: colors.gold },
                }),
                text("1. Open Lesson 1\n2. Show learn card\n3. Complete a Tibetan-only check\n4. Create a History Corner task\n5. Show saved activity log", {
                  name: "demo-list",
                  width: fill,
                  height: hug,
                  style: { fontFace: "Trebuchet MS", fontSize: 28, color: colors.white },
                }),
              ]),
            ),
          ],
        ),
      ]),
    ),
    { frame: { left: 0, top: 0, width: 1920, height: 1080 }, baseUnit: 8 },
  );
  slide.speakerNotes.setText(
    "The close is that this is practical and meaningful: a small app that helps children start Tibetan with confidence, while using AI in a narrow, safer way. Next, I would expand audio, curriculum, and teacher review tools.",
  );
}

const pptxBlob = await PresentationFile.exportPptx(presentation);
await pptxBlob.save(`${OUT}/tibetan-kids-learning-2min-presentation.pptx`);

for (let i = 0; i < presentation.slides.count; i += 1) {
  const slide = presentation.slides.getItem(i);
  const png = await slide.export({ format: "png" });
  await writeFile(`${PREVIEW}/slide-${String(i + 1).padStart(2, "0")}.png`, Buffer.from(await png.arrayBuffer()));
  const layout = await slide.export({ format: "layout" });
  await writeFile(`${PREVIEW}/slide-${String(i + 1).padStart(2, "0")}.layout.json`, Buffer.from(await layout.arrayBuffer()));
}

console.log(`Deck written to ${OUT}/tibetan-kids-learning-2min-presentation.pptx`);
console.log(`Previews written to ${PREVIEW}`);
process.exit(0);
