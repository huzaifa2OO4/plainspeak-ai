# PlainSpeak AI

## Project Brief
PlainSpeak AI is a document translation tool that converts dense legal, medical, or technical jargon into accessible, 6th-grade level English. It is built for everyday users navigating complex contracts. I chose this idea because it solves a real-world problem (information asymmetry) and requires an LLM's natural language comprehension—making the AI central to the product, not just a chatbot.

## Setup Instructions
Ideally, a new developer can run this in under 5 minutes:

1. Clone the repository: `git clone <your-repo-link>`
2. Install dependencies: `npm install`
3. Create a `.env.local` file in the root directory.
4. Add your Google Gemini API key: `GEMINI_API_KEY=your_api_key_here`
5. Run the development server: `npm run dev`
6. Open http://localhost:3000

## Architecture & AI Integration
- **Frontend:** Next.js (React) with Tailwind CSS. Uses semantic HTML and ARIA attributes to support accessibility.
- **Backend:** Next.js Serverless Route (`app/api/simplify/route.ts`). Hides the API key securely.
- **AI/LLM:** Google Gemini 3.6 Flash via `@google/generative-ai`.
- **Prompt Logic:** The prompt is instructed to act as a plain-language translator and is strictly forced to return only raw JSON (`{"summary": "...", "keyPoints": [...]}`). This ensures the AI solves the core problem while maintaining predictable UI rendering without markdown breaking the frontend.

## Deployment & Operations
- **Hosting:** Vercel
- **Failing Safely:** API routes use `try/catch` blocks. If the AI fails, the frontend receives a 500 status and displays a safe fallback UI message instead of crashing.
- **Rollback Plan:** Vercel retains deployments for previous commits. In the event of a critical failure, the recovery plan is to access the Vercel dashboard, locate the last stable deployment, and promote it to production.

## Known Limitations & Future Improvements
- **Limitations:** Large PDFs cannot be uploaded yet; text must be pasted manually.
- **Future Improvements:** Add a file upload feature (PDF parsing) and integrate a schema validation library (like Zod) to verify the AI's JSON output before sending it to the client.

## Reflection
**What was the hardest part?** Enforcing consistent JSON structures from the LLM.

**Why was it difficult?** AI naturally wants to output conversational text or markdown, which can break `JSON.parse()` on the backend.

**What would you do differently next time?** I would implement an intermediary validation step using Zod to rigorously check the AI output schema before sending it to the frontend.

**What surprised you?** I was surprised by how much ARIA attributes (`aria-live="polite"`, `aria-invalid`) can improve the screen-reader experience for dynamic loading and error states with very little code.