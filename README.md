# 🌅 OpenHorizon — Personal AI Gateway

<p align="center">
  <strong>OpenHorizon by AAGNEY</strong><br/>
  <em>Your personal AI assistant — runs on your hardware, talks on your channels</em>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="MIT License"></a>
  <a href="https://github.com/aagney/openhorizon"><img src="https://img.shields.io/badge/Node.js-24%2B-brightgreen?style=for-the-badge&logo=node.js" alt="Node.js 24+"></a>
  <a href="https://github.com/aagney/openhorizon"><img src="https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript" alt="TypeScript"></a>
  <img src="https://img.shields.io/badge/Built%20by-AAGNEY-orange?style=for-the-badge" alt="Built by AAGNEY">
</p>

---

**OpenHorizon** is a personal AI gateway you self-host on your own devices.
It connects your AI models (Claude, GPT-4, Gemini, and more) to the messaging
channels you already use — WhatsApp, Telegram, Slack, Discord, iMessage, and 20+ others.

Built by **Aagney Lineesh (AAGNEY)** as a full rebrand and upgrade of the
open-source [openclaw](https://github.com/openclaw/openclaw) project.

---

## ✨ Features

- 🤖 **Multi-model AI** — Claude, GPT-4o, Gemini, local models via Ollama
- 💬 **20+ messaging channels** — WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Teams, Matrix, IRC, LINE, and more
- 🔌 **Plugin system** — extend with your own tools and integrations
- 🏠 **Self-hosted** — runs entirely on your own hardware, your data stays yours
- 🔊 **Voice support** — speak and listen on macOS / iOS / Android
- 🤝 **Multi-agent** — spawn sub-agents, orchestrate complex tasks
- 🛡️ **Sandboxed execution** — safe code execution via Docker/Podman sandbox
- 📱 **Native apps** — macOS, iOS, Android companions

---

## 🚀 Quick Start

### Requirements

| Tool | Version |
|------|---------|
| Node.js | `>= 24.0.0` |
| pnpm | `>= 9.0.0` |
| Git | any recent |

### Install

```bash
# Clone the repo
git clone https://github.com/aagney/openhorizon.git
cd openhorizon

# Install dependencies
pnpm install --ignore-scripts

# Run the onboarding wizard (sets up gateway, channels, AI keys)
node openhorizon.mjs onboard
```

### Run

```bash
# Start the gateway
node openhorizon.mjs start

# Check status
node openhorizon.mjs status

# See all commands
node openhorizon.mjs --help
```

---

## 📡 Supported Channels

WhatsApp · Telegram · Slack · Discord · Google Chat · Signal · iMessage ·
BlueBubbles · IRC · Microsoft Teams · Matrix · Feishu · LINE · Mattermost ·
Nextcloud Talk · Nostr · Synology Chat · Tlon · Twitch · Zalo · WeChat ·
QQ · WebChat

---

## 🛠️ Development

```bash
# Run fast unit tests
pnpm run test:fast

# Run full unit tests
pnpm run test:unit

# Type check
pnpm run typecheck

# Lint
pnpm run lint

# Build
pnpm run build
```

### Test Results

```
Tests: 6,418 passed ✅
```

---

## 📁 Project Structure

```
openhorizon/
├── src/              # Core gateway source (TypeScript)
├── extensions/       # Channel integrations (Telegram, Slack, Discord, etc.)
├── packages/         # Shared packages (plugin SDK, memory host SDK)
├── ui/               # Web UI (React)
├── apps/             # Native apps (macOS, iOS, Android)
├── scripts/          # Build & release scripts
├── test/             # Integration & e2e tests
└── openhorizon.mjs   # CLI entry point
```

---

## 🔧 Environment Variables

All configuration uses `OPENHORIZON_*` environment variables:

```bash
OPENHORIZON_HOME=~/.openhorizon          # Config directory
OPENHORIZON_CONFIG_PATH=~/.openhorizon/config.json
OPENHORIZON_LOG_LEVEL=info               # debug | info | warn | error
OPENHORIZON_PORT=3000                    # Gateway HTTP port
```

---

## 📋 Roadmap

- [x] Phase 1 — Core rebrand (OpenClaw → OpenHorizon)
- [ ] Task 4 — Multi-Agent System
- [ ] Task 5 — Proactive Heartbeat
- [ ] Task 6 — Model Router
- [ ] Task 7 — Hardware / IoT Integration
- [ ] Task 8 — Voice
- [ ] Task 9 — Self-Learning
- [ ] Task 10 — Enterprise Dashboard

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

Original project copyright © 2025 Peter Steinberger.
OpenHorizon fork copyright © 2026 Aagney Lineesh (AAGNEY).

---

## 👤 Author

**Aagney Lineesh**
- GitHub: [@aagney](https://github.com/aagney)
- Project: [OpenHorizon](https://github.com/aagney/openhorizon)

---

<p align="center">
  <em>Built with ❤️ by AAGNEY · Forked from openclaw/openclaw (MIT)</em>
</p>
