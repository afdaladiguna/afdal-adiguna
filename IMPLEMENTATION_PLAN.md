# Portfolio Website - Afdal Adiguna

Website portofolio untuk Full Stack Developer dengan fokus pada backend dan data-driven development. Desain terinspirasi dari about.google dan antigravity.google dengan estetika minimalis, light mode, dan animasi smooth.

---

## Tech Stack

| Layer | Technology | Keterangan |
|-------|-----------|-------------|
| **Frontend** | Next.js 16 + TypeScript | React framework dengan SSR/SSG |
| **UI Components** | shadcn/ui | Reusable, customizable components |
| **Styling** | TailwindCSS 4 | Utility-first CSS |
| **Animations** | Framer Motion | Scroll & hover animations |
| **Icons** | Lucide React | Included with shadcn |
| **Fonts** | Google Fonts (Outfit) | Modern sans-serif |
| **Backend** | Go + Gin | REST API (prepared for MySQL + GORM) |
| **Contact Form** | Formspree | Third-party form handling |

---

## Design System (Tailwind + shadcn)

### Colors (globals.css)
```css
--background: 0 0% 100%;        /* #FFFFFF */
--foreground: 222 47% 11%;      /* Dark text */
--muted: 210 40% 96%;           /* #F8F9FA */
--muted-foreground: 215 16% 47%;
--accent: 217 91% 60%;          /* Google Blue #1A73E8 */
--border: 220 13% 91%;          /* #E8EAED */
--radius: 1rem;
```

### Font
```css
--font-sans: 'Outfit', sans-serif;
```

---

## Project Structure

```
afdal-adiguna/
├── frontend/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/               # shadcn components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── content.ts        # Placeholder data
│   └── lib/
│       ├── utils.ts          # shadcn utils (cn function)
│       └── animations.ts
├── backend/
│   ├── cmd/main.go
│   ├── internal/
│   │   ├── handlers/
│   │   └── routes/
│   ├── go.mod
│   └── go.sum
```

---

## Components (using shadcn + custom)

| Component | shadcn | Custom |
|-----------|--------|--------|
| Button | ✅ | - |
| Card | ✅ | - |
| Badge | ✅ | For tech stack |
| Input, Textarea | ✅ | For contact form |
| Navbar | - | ✅ |
| Hero | - | ✅ |
| About | - | ✅ |
| Skills | - | ✅ (uses Badge) |
| Projects | - | ✅ (uses Card) |
| Experience | - | ✅ (uses Card) |
| Contact | - | ✅ (uses Input) |
| Footer | - | ✅ |

---

## Backend API (Go + Gin)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/info` | API info |

---

## Installation Commands

### Frontend
```bash
cd frontend

# Install dependencies
npm install framer-motion

# Initialize shadcn
npx shadcn@latest init

# Add components
npx shadcn@latest add button card badge input textarea
```

### Backend
```bash
cd backend
# Already installed: gin, gorm
```

---

## Verification

```bash
# Frontend
cd frontend && npm run dev
# → http://localhost:3000

# Backend
cd backend && go run cmd/main.go
# → http://localhost:8080/api/health
```

---

## Timeline

| Phase | Duration |
|-------|----------|
| Setup | ~15 min |
| Frontend Components | ~1.5 jam |
| Backend | ~15 min |
| Polish | ~30 min |
| **Total** | **~2.5 jam** |