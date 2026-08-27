# PlainSpeak AI

## Project Brief

PlainSpeak AI is an AI-powered document translation tool that converts dense legal, medical, and technical jargon into clear, accessible English written at approximately a 6th-grade reading level. It is designed for anyone who struggles to understand complex technical language, especially when dealing with contracts, reports, consent forms, or other important documents. PlainSpeak AI uses an LLM as a core utility rather than as a generic chatbot, transforming difficult language into a simple summary and key points.

## Live Application

**Live Demo:** https://plainspeak-ai-kulm.vercel.app/

## GitHub Repository

**Source Code:** https://github.com/huzaifa2OO4/plainspeak-ai

---

## Features

* Simplifies complex legal, medical, and technical language.
* Converts text into approximately 6th-grade English.
* Generates a simple summary.
* Extracts important key points.
* Displays word and character counts.
* Provides loading and error states.
* Validates empty input before sending a request.
* Responsive web interface.
* Accessibility features including ARIA attributes and semantic HTML.
* AI-powered processing using Google Gemini.

---

## Technology Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

### Backend

* Next.js Serverless API Routes
* Google Gemini API

### Testing

* Jest
* React Testing Library

### Deployment

* Vercel
* GitHub

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/huzaifa2OO4/plainspeak-ai.git
cd plainspeak-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the Gemini API key

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_api_key_here
```

Do not commit the `.env.local` file or expose the API key in the frontend.

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

---

## Architecture Overview

PlainSpeak AI follows a simple Next.js architecture.

### Frontend

The main user interface is implemented in:

```text
app/page.tsx
```

The frontend is responsible for:

* Accepting document text.
* Validating empty input.
* Displaying word and character counts.
* Showing loading states.
* Sending requests to the backend.
* Displaying AI-generated summaries and key points.
* Displaying user-friendly error messages.

### Backend

The AI processing endpoint is:

```text
app/api/simplify/route.ts
```

The backend:

1. Receives the document text.
2. Validates the request.
3. Sends the text to Google Gemini.
4. Requests a structured JSON response.
5. Removes unexpected markdown code fences if necessary.
6. Parses the JSON response.
7. Returns the result to the frontend.
8. Handles API and parsing failures safely.

### Environment Variables

The Gemini API key is stored as:

```env
GEMINI_API_KEY
```

The key is stored securely through environment variables and is not hard-coded into the application.

---

## AI Integration

Google Gemini is used as the core language-processing engine of PlainSpeak AI.

The model is instructed to act as a plain-language translator rather than a conversational chatbot.

The main prompt instructs Gemini to:

* Simplify the provided text for a 6th-grade reader.
* Avoid markdown.
* Return only valid JSON.
* Provide a short summary.
* Provide important key points.

The expected response format is:

```json
{
  "summary": "A simple summary of the text",
  "keyPoints": [
    "Important point 1",
    "Important point 2",
    "Important point 3"
  ]
}
```

### Why Structured JSON?

Structured JSON makes the AI output predictable and easier for the frontend to render.

Instead of displaying arbitrary AI-generated text, the frontend receives defined fields:

* `summary`
* `keyPoints`

The backend also attempts to remove accidental markdown code fences before parsing the response.

---

## Error Handling & Safe Failure

PlainSpeak AI is designed to fail safely when the AI service or user input causes a problem.

### Empty Input

If the user submits an empty document, the application prevents the request and displays an error message.

The backend also validates the request and returns an HTTP `400` response when no text is provided.

### AI/API Failure

The backend uses `try/catch` error handling. If the Gemini API fails or the AI response cannot be parsed as valid JSON, the backend returns an HTTP `500` response.

The frontend checks the API response and displays a user-friendly message:

```text
The AI service is currently unavailable. Please try again.
```

The loading state is reset after both successful and unsuccessful requests.

---

## Accessibility

PlainSpeak AI was tested using the WAVE accessibility evaluation tool and Lighthouse.

### WAVE Results

| Category        | Result |
| --------------- | -----: |
| Errors          |  **0** |
| Contrast Errors |  **0** |
| Alerts          | **16** |
| Features        |  **1** |
| Structure       |  **5** |
| ARIA            |  **4** |

The audit reported **0 accessibility errors** and **0 contrast errors**.

### Accessibility Features

The application includes:

* `aria-label` for the document input.
* `aria-invalid` for communicating validation/error states.
* `role="alert"` for important error messages.
* An accessible label for the simplified results section.
* Semantic HTML elements including `main`, `header`, `section`, `form`, and `footer`.

---

## Performance

A Mobile Lighthouse audit produced the following results:

| Category       |       Score |
| -------------- | ----------: |
| Performance    |  **92/100** |
| Accessibility  | **100/100** |
| Best Practices | **100/100** |
| SEO            | **100/100** |

The application achieved a Performance score above the target of 90 and perfect scores in Accessibility, Best Practices, and SEO.

---

## Testing

PlainSpeak AI uses **Jest** and **React Testing Library**.

The `Home` component includes tests for:

1. Rendering the main PlainSpeak AI heading.
2. Showing an error when the user submits empty text.
3. Correctly updating the document text input.

### Test Evidence

The test suite successfully executes the three component tests, and a coverage report is generated using Jest.

Test and coverage output is included separately as project submission evidence.

---

## Deployment

PlainSpeak AI is deployed using Vercel.

### Deployment Workflow

```text
GitHub Repository
       ↓
   Git Push
       ↓
 Vercel Deployment
       ↓
 Production Website
```

The project uses automatic deployment from GitHub to Vercel.

### Production URL

https://plainspeak-ai-kulm.vercel.app/

### Deployment Checklist

* [x] Application deployed successfully.
* [x] Production URL tested.
* [x] GitHub repository available.
* [x] Automatic GitHub-to-Vercel deployment configured.
* [x] Gemini API key configured through environment variables.
* [x] Gemini API integration tested.
* [x] Empty-input validation implemented.
* [x] Loading state implemented.
* [x] Error handling implemented.
* [x] Unit tests completed.
* [x] Test coverage generated.
* [x] Mobile Lighthouse audit completed.
* [x] Accessibility audit completed.
* [x] WAVE accessibility errors verified as zero.
* [x] Rollback procedure documented.

---

## Rollback Plan

If a production deployment introduces a critical issue, the previous known-good Vercel deployment can be restored through the Vercel dashboard.

If necessary, the problematic GitHub commit can also be reverted and redeployed.

The rollback strategy is therefore based on maintaining a known-good production deployment and using Vercel's deployment history for recovery.

---

## Known Limitations

* Large PDF documents cannot currently be uploaded directly.
* Users must currently paste document text manually.
* AI-generated explanations should still be verified by a qualified professional when making important legal or medical decisions.
* AI output may occasionally require additional validation.

---

## Future Improvements

### 1. PDF and Document Upload

Add support for uploading PDF and other document formats so users do not have to manually copy and paste text.

### 2. AI Response Validation

Implement Zod or another schema validation library to validate Gemini's JSON response before sending it to the frontend.

### 3. Larger Document Support

Improve handling of long documents by adding document chunking and processing strategies.

### 4. Improved AI Reliability

Add additional validation and fallback handling for unexpected AI responses.

---

## Reflection

### What Was Hardest?

The hardest part was enforcing a consistent JSON structure from the LLM. AI models naturally tend to produce conversational text or markdown, which can cause `JSON.parse()` to fail and break the expected frontend data structure.

Designing the prompt to request only valid JSON and adding backend handling for unexpected output made the AI integration more reliable.

### What Would I Do Differently Next Time?

I would implement an intermediary validation step using a schema validation library such as Zod. This would allow the application to rigorously verify that the AI response contains the expected fields and data types before sending it to the frontend.

I would also implement document upload and PDF parsing earlier because many real-world users would prefer uploading a document instead of manually copying and pasting its contents.

### One Thing I Learned That Surprised Me

I was surprised by how much accessibility can be improved through relatively small implementation details. Attributes such as `aria-label`, `aria-invalid`, and `role="alert"` can make interface states and error messages more understandable to assistive technologies without requiring major changes to the visual design.

---

## Project Links

**Live Application:** https://plainspeak-ai-kulm.vercel.app/

**GitHub Repository:** https://github.com/huzaifa2OO4/plainspeak-ai
