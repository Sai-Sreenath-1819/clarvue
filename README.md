# Clarvue — Clarity before commitment

Clarvue is an AI-powered startup validator designed to give founders a brutally honest yet hopeful verdict on their business ideas before investing capital. 

Built using a modern glassmorphic theme and high-contrast visuals, Clarvue guides founders through a multi-step structured input flow, evaluates their market viability, and renders a comprehensive, exportable Clarity Report.

---

## Key Features

- **Brutally Honest AI Evaluation**: Leverages advanced language models to evaluate startup ideas across 6 core criteria (overview, opportunities, harsh truths, GTM, first validation moves, and viability scoring metrics).
- **Searchable AI Model Selector**: A custom, searchable dropdown UI supporting all active Google Gemini and Anthropic Claude models (such as `gemma-4-31b-it`, `gemini-2.5-pro`, and `claude-3-5-sonnet`) filtered based on project rate-limit quotas.
- **Robust Thinking-Model Parser**: Backend engine filters out thoughts/thinking blocks returned by deep reasoning models (like Gemma 4) to guarantee clean JSON processing and avoid syntax crashes.
- **Inline Key Override & Auto-Retry**: If keys are invalid or missing, the interface prompts the user inline. Typing a key and clicking **Save & Retry** automatically saves settings and resubmits without losing user input.
- **Confetti Showers & Exporting**: High-scoring ideas trigger confetti celebrations. Full sharing options (copy shareable link, post to X, and export styled PDF copies) are available, gated by email capture.
- **Local Database Storage**: Relies on a local SQLite database using Prisma 7 and `better-sqlite3` driver adapters to store generated reports.

---

## Technology Stack

- **Core**: Next.js 14 (App Router, React 18, TypeScript)
- **Styling**: Tailwind CSS & Vanilla CSS (incorporating glassmorphism and animated background blobs)
- **Database**: SQLite (via Prisma 7 & `@prisma/adapter-better-sqlite3` driver adapter)
- **LLM Integrations**: Google `@google/generative-ai` & Anthropic `@anthropic-ai/sdk`
- **Libraries**: `canvas-confetti`, `jspdf`, `html2canvas`, and `lucide-react`

---

## Safe Public Exposing
It is **100% safe to expose this repository publicly on GitHub**. All sensitive local information is excluded:
- `.env` and `.env.local` files containing your private API keys are strictly ignored in `.gitignore`.
- Local SQLite database files (`*.db`, `*.db-journal`, `*.db-wal`) containing your generated startup validation data are strictly ignored in `.gitignore`.

---

## Installation & Setup

### 1. Prerequisites
Ensure you have **Node.js 18+** installed.

### 2. Clone the Repository
```bash
git clone <your-repository-url>
cd clarvue
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Create a `.env.local` file in the root directory and add your API keys:
```env
GEMINI_API_KEY="your-google-ai-studio-api-key"
ANTHROPIC_API_KEY="your-anthropic-claude-api-key"
```

*Note: You can also leave these blank and enter custom API keys dynamically in the website's settings drawer.*

Create a `.env` file in the root directory for Prisma's database path:
```env
DATABASE_URL="file:./dev.db"
```

### 5. Initialize Database & Run Migrations
Generate the Prisma client and apply the SQLite migrations:
```bash
npx prisma migrate dev --name init
```

### 6. Run the Development Server
Start the development server:
```bash
npm run dev
```

Open your browser to [http://localhost:3000](http://localhost:3000) to see the application running.
