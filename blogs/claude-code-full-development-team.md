---
title: "How We Turned Claude Code Into a Full Development Team for Postcard 2.0"
author: "Munir Siddiqui"
date: "2026-11-28"
readTime: "5 min read"
excerpt: "How specialist subagents, MCP servers and a test-gated CI pipeline turned Claude Code into a development team that reads the ticket, builds the feature and tests it in a browser."
tags: ["Claude Code", "AI Agents", "MCP", "Monorepo", "Playwright", "CI/CD", "Developer Productivity"]
cover: "/blogs/images/claude-code-cover.png"
---

# How We Turned Claude Code Into a Full Development Team for Postcard 2.0

![Shipping faster with Claude Code](/blogs/images/claude-code-cover.png)

If you've ever shipped a feature for a software product, this will sound familiar.

You open the Jira ticket. You open Figma. You squint at the design and rebuild it pixel by pixel, guessing the spacing because nobody exported it. You wire it to the API. You check it in the browser. You open a PR.

And then QA sends back a spreadsheet full of bugs.

So you go round again.

None of these steps is hard. None of them is even slow on its own. The real time-killer is everything in between: switching tabs, copying values, explaining the same context to yourself and to your AI assistant.

So we asked a simple question. What if the AI could do the in-between part?

Not just suggest the next line of code. Actually read the ticket, open the design, build the thing, test it in a browser and tell us what it did.

Turns out, it can. Here's the setup we built at DigiplusIT for Postcard 2.0, and how it took most of the waiting out of every feature we ship.

![PostcardV2 development setup with Claude Code, MCP servers and the CI/CD pipeline](/blogs/images/claude-code-dev-setup.png)
*Fig. 1.1: PostcardV2 development setup with Claude Code, MCP servers and the CI/CD pipeline*

In short: Claude Code sits in the middle of everything. It works inside one monorepo that holds the whole product, hands each task to a specialist agent that knows that part of the code, and talks to Figma, Jira, Playwright and Notion through MCP. Every change still goes through a developer's review and an automated test gate before it reaches production on AWS.

Here's how each piece works.

## 1. Everything in one place

AI is only as good as what it can see. If your frontend lives in one repo, your API in another and your admin panel somewhere else, the AI is basically working blindfolded. It guesses how things connect. And when AI guesses, you spend your afternoon fixing its guesses.

So the whole product lives in one monorepo (Turbo monorepo):

- **frontend**: the public website (Next.js 15)
- **admin**: the dashboard for managing content (Next.js 16)
- **backend**: the REST API (Express, Prisma, Postgres)
- **testing**: a Playwright end-to-end suite

Now Claude sees all four application/services at once. Need a new field? It adds it to the API, the admin form that edits it and the website card that shows it. One task. One pass.

## 2. Four agents, each expert in their own domain

Here's the thing about one big general-purpose AI assistant. It knows a little about everything and nothing about your project.

Ask it to build a component and it will happily invent a new button, even though there are already six perfectly good ones in the codebase.

So instead of one assistant, we run four specialist agents. Each has its own playbook: the stack, the patterns, the hard rules, and what "done" actually means.

- **frontend-developer** reuses existing components, sticks to the design tokens and keeps state sane. Zustand holds what the user asked for. TanStack Query holds what the server returned. No mixing.
- **backend-developer** knows the API layers, the business rules and the database inside out. It also keeps two schemas apart: the database schema (how data is stored) and the application schema (what the API promises). Only the service layer converts between them, so database details never leak into the frontend.
- **admin-developer** builds every dashboard feature with the exact same structure. Same files, same patterns. Reviews take minutes, not hours.
- **bug-fixer** takes the QA bug sheet and works through it, one bug at a time.

And all four share a design-system skill that knows the brand colours, the fonts and the contrast rules.

Write the knowledge down once. Get it applied on every single task.

![Claude subagents, each used for a different part of the project](/blogs/images/claude-code-specialist-agents.png)
*Fig. 1.3: Claude subagents, each used for a different part of the project*

## 3. MCP: Plugging Claude into the tools we already use

This is where it gets fun.

MCP (Model Context Protocol) lets Claude talk directly to other tools. No more copy-pasting from one window into another. No more screenshots dropped into chat.

- **Figma**: Claude reads the actual design. Real spacing, real colours, real assets. No squinting.
- **Jira**: it reads the ticket for context, then comments and moves it across the board when the work is done.
- **Playwright**: it opens the running app, clicks around and takes screenshots to check its own work. Yes, the AI tests itself.
- **Notion**: it pulls in the specs and notes the ticket forgot to mention.

On top of that, Claude can query the local Postgres database to see real data, pull bugs from the QA sheet and check CI, all from the terminal.

Put it all together and the workflow looks very different. The AI has the full context of the project, knows the rules of each part of the code, and can reach the tools the work depends on. What used to take a day of switching between tabs, tickets and designs now happens in one place, in one flow. The developer spends less time moving information around and more time on decisions that actually need a human.

## "Okay, but doesn't the AI break things?"

Fair question.

Every pull request runs the full end-to-end test suite, and if a single test fails, nothing ships. Only the parts of the app that changed get deployed to AWS. And the agents never commit or merge on their own. A developer reviews every change before it goes anywhere.

The AI does the heavy lifting. A person still holds the keys.
