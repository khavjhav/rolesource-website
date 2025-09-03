# Rolesource Website

> **One-liner:**  
Rolesource is an AI-powered B2B SaaS platform that matches businesses with the perfect virtual assistant, streamlining hiring and management for busy teams.

## Elevator Pitch

Rolesource solves the challenge of finding, vetting, and managing remote assistants for businesses. Using proprietary AI, it matches companies with top candidates, explains fit scores, and automates onboarding. The platform includes secure messaging, project management, time tracking, and payments—all in one place. Admin tools help prevent fraud and ensure quality, while integrations with Microsoft 365 make collaboration seamless.

## Status

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![Coverage](https://img.shields.io/badge/coverage-90%25-green)
![License](https://img.shields.io/badge/license-private-red)

## Live Links

- [Website/Landing Page](https://rolesource.ai)
- [Demo Video](https://youtu.be/your-demo-video) <!-- Replace with actual link -->
- [Pitch Deck](https://rolesource.ai/pitch-deck.pdf) <!-- Replace with actual link -->
- [Documentation](https://rolesource.ai/docs) <!-- Replace with actual link -->
- [Issue Tracker](https://github.com/rolesource/rolesource-website/issues)

---

## Architecture at a Glance

```
+-------------------+      +-------------------+      +-------------------+
|   Frontend (Web)  | ---> |   Backend (API)   | ---> |   AI Services     |
| Next.js, React    |      | Node.js, Express  |      | Embeddings, LLMs  |
+-------------------+      +-------------------+      +-------------------+
        |                        |                          |
        v                        v                          v
+-------------------+      +-------------------+      +-------------------+
|   Data Stores     |      |  Integrations     |      |  Admin Tools      |
| PostgreSQL, Redis |      | Azure, Stripe     |      | Fraud Detection   |
+-------------------+      +-------------------+      +-------------------+
```

**Stack Summary:**  
- **Frontend:** Next.js, React, Tailwind CSS  
- **Backend:** Node.js, Express  
- **AI:** Embeddings, LLMs, custom rules  
- **Data:** PostgreSQL, Redis  
- **Integrations:** Azure (Outlook, Teams), Stripe  
- **Other:** Admin dashboard, fraud detection

---

## Features

- **AI-powered matching engine** (embeddings + rules + feedback loop)
- **Curated candidate list** with fit scores and explanations
- **Secure messaging** and project/task management
- **Time tracking** and payments
- **Role templates** and screening assessments
- **Admin review tools** and fraud detection

---

## Roadmap

**Near-term:**  
- MVP features  
- Azure integrations (Outlook/Teams)  
- Role templates and assessments

**Medium-term:**  
- Marketplace listing  
- Automated billing  
- Advanced assessments

[Public Roadmap & Issues](https://github.com/rolesource/rolesource-website/projects)

---

## License

This repository is **private**.  
Third-party libraries are used under their respective licenses (see `package.json`).

---

## Links

- [Website/Landing Page](https://rolesource.ai)
- [Demo Video](https://youtu.be/your-demo-video) <!-- Replace with actual link -->
- [Pitch Deck](https://rolesource.ai/pitch-deck.pdf) <!-- Replace with actual link -->
- [Issue Tracker](https://github.com/rolesource/rolesource-website/issues)
- **Security Contact:** security@rolesource.ai

---
Made by Metaora Inc.