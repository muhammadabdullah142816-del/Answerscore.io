# design/signature_generator.md - Viral Utility Blueprint

## Goal
Build a free "Founder's Signature Generator" that embeds an "AI-Verified" badge, driving referral traffic back to AnswerScore.io.

## 1. UI/UX Flow (3-Step Wizard)
- **Component:** `components/tools/signature-generator.tsx`
- **Location:** `app/page.tsx` (New section "Free Tools")
- **Steps:**
    1.  **Identity:** Name, Role, Company, Website, Phone (Optional), Avatar URL.
    2.  **AI Scan (Simulated):** Progress bar mimicking a "Survival Score" check.
    3.  **Preview & Ship:**
        - Visual preview of the email signature.
        - "AI Verified" badge (e.g., "AI Visibility Score: 92/100").
        - **Action:** "Copy HTML" button.

## 2. Technical Specs
- **State Management:** React `useState` for wizard steps and form data.
- **HTML Generation:** Template literal with inline styles (for email client compatibility).
    - **Crucial:** Tracking link `https://answerscore.io?ref=signature_badge`.
- **Styling:** Glassmorphism card, matching the "Pro Max" Light/Dark mode.

## 3. SEO & Schema
- **JSON-LD:** Inject `SoftwareApplication` schema into the page.
- **MetaData:** "Free Email Signature Generator for Founders" (if we made it a detailed page, but for now it's a section, so schema is key).

## 4. Implementation Steps
1.  Create `components/tools/signature-generator.tsx`.
2.  Implement Step 1 Form.
3.  Implement Step 2 Mock Animation.
4.  Implement Step 3 Preview & Copy Logic.
5.  Integrate into `app/page.tsx`.
6.  Add Schema.
