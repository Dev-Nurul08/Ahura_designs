# Ahura Dessigns — Editorial Redesign (Full-Stack)

Production-ready redesign of **[ahuradessigns.com](https://ahuradessigns.com/)** built with **React + TypeScript + Tailwind CSS + Vite** (frontend) and **Node.js + Express** (backend REST API + static build serving), configured for **Vercel** deployment.

## Verified Business Identity
- **Studio:** Ahura Dessigns — *Logo, Graphics, Banner Design and Print*
- **Founder:** Nevill Guarrd (Est. 1992)
- **Address:** 6-7, Ava Baug Shopping Center, Seth Shapoorji Jokhi Marg, Opp. Navsari Bus Port, Navsari - 396445, Gujarat, India
- **GPS:** `20.9452337, 72.9342497`
- **Phone:** `+91 98252 73377` / `+91 82002 67180`
- **Email:** `ahuradessigns@gmail.com`

## Key Features
- Logo-derived solid print-studio palette (crimson `#C81E1E`, obsidian `#161618`, amber `#D4731A`, cyan `#0A84B8`, green `#4D9E24`, warm paper `#F7F4EF`) — zero gradients, zero neon, zero glassmorphism.
- Editorial typography pairing **Fraunces** (display serif), **Plus Jakarta Sans** (body sans), and **IBM Plex Mono** (technical labels/codes).
- Interactive Studio Showcase plate viewer with full-screen Lightbox modal.
- 6 Core Services + filterable 32-item Print & Design Catalog shortlist that dynamically pre-fills the inquiry form.
- Verified Client Reviews (Lions Orthopedic Hospital, Raghuvanshi Honda, Kataria Automobiles, Prabhakunj) + authentic client logo wall.
- Interactive Location module with Live Map / Arrival Guide switcher, one-tap Copy Address & Copy GPS buttons, and shareable Direction Card modal.
- Express REST API (`/api/health`, `/api/studio`, `POST /api/inquiry`, `GET /api/inquiries/:refId`) with validation and trackable `AHR-XXXXXX` reference IDs.
- Mobile-first layout with slide-out drawer menu and sticky Call / Directions / Enquire bottom dock.

## Local Development
```bash
npm run install:all
npm run build
npm start
```
The unified server runs on `http://localhost:3001`.
