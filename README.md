# LexGuard — AI Contract Risk Analyzer

LexGuard is a production-grade legal technology application that leverages AI to identify risks in commercial contracts. It provides a comprehensive dashboard, split-view analysis, and automated redlining suggestions.

![LexGuard Preview](https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200)

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS v4, Framer Motion, Zustand
- **Backend**: Node.js, Express, tsx
- **AI**: Anthropic Claude 3 Sonnet
- **Database & Auth**: Supabase (PostgreSQL, Auth, Storage)
- **PDF Processing**: react-pdf, pdfjs-dist, mammoth.js

## 🛠️ Local Setup

1. **Clone and Install**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file based on `.env.example`:
   ```env
   ANTHROPIC_API_KEY=your_key
   VITE_SUPABASE_URL=your_url
   VITE_SUPABASE_ANON_KEY=your_key
   SUPABASE_SERVICE_ROLE_KEY=your_key
   ```

3. **Supabase Setup**:
   Run the SQL provided in `supabase/schema.sql` in your Supabase SQL Editor.

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 🏗️ Architecture

```text
[Client: React] <---> [Server: Express] <---> [Claude AI API]
      |                     |
      +------> [Supabase] <-+
               (Auth/DB)
```

## ⚖️ Risk Scoring Logic

LexGuard uses a weighted scoring algorithm to determine the overall risk profile:
- **Liability**: 35%
- **Indemnification**: 30%
- **Data Privacy**: 20%
- **Termination**: 15%

## 📝 Portfolio Talking Points

- **Complex Document Processing**: Implementation of real-time PDF text extraction and synchronization between a document viewer and analysis results.
- **AI Prompt Engineering**: Highly structured system prompts for Claude to ensure consistent JSON outputs and legal-grade reasoning.
- **Full-Stack Integration**: Seamless integration of Supabase for real-time data persistence and authentication.
- **Responsive Design**: A sophisticated split-view layout that maintains usability across different screen sizes.

---
Built with ❤️ by the LexGuard Team.
