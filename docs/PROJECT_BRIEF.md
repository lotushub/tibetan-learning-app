# Project Brief

## Founder Project
`Tibetan Kids Learning`

## Pain Point
Tibetan diaspora children often do not have child-friendly digital tools that teach Tibetan in a structured way. Existing resources are often too academic, too text-heavy, or not interactive enough for beginners.

## User
Primary user: Tibetan children ages 6-12 and their parents or community teachers.

## Problem / Solution Fit
The app teaches core Tibetan vocabulary, alphabet, and grammar in small guided lessons. It uses an LLM to generate short child-friendly history facts and quiz questions, which standard code cannot easily create with varied wording and age-appropriate phrasing.

## Why This Passes The Green Light Filter
1. Business Case: It solves a real education-access problem for a clear user group.
2. AI Core: The history fact and quiz generation depend on LLM reasoning and structured content creation.
3. Feasibility: The MVP fits a four-day build because the core scope is one guided learning flow plus one AI feature.
4. Data Availability: Verified lesson content is stored locally and the history generator uses curated prompts plus fallback content.

## MVP Scope
1. Learn-first lesson flow for alphabet, greetings, and grammar basics.
2. Tibetan-only answer checks for better recall.
3. LLM-generated history fact plus multiple-choice question.
4. Server-side persistence of lesson sessions and history tasks.

## Non-Goals For MVP
1. User accounts
2. Teacher dashboard
3. Full curriculum coverage
4. Production-grade analytics
