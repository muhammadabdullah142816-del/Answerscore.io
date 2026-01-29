# design/tasks.md - Theme Management System

## Goal
Implement a high-performance theme system with Light/Dark modes and a unique "Eye Protection" reading layer.

## 1. Infrastructure (Editor Agent)
- **File:** `app/layout.tsx`
- **Task:** Wrap application in `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>`, replacing the hardcoded `className="dark"`.
- **File:** `components/providers/eye-protection-provider.tsx` (New)
- **Task:** Create context to manage `eyeProtection` state (boolean).
    - Persist to `localStorage`.
    - Apply `.eye-protection` class to `<body>`.

## 2. CSS Architecture` (Editor Agent)
- **File:** `app/globals.css`
- **Logic:**
    ```css
    .eye-protection {
        --background: #F5F5DC !important; /* Unbleached paper */
        --foreground: #36454F !important; /* Soft charcoal */
        --card: #EDEDD6 !important;
        --popover: #EDEDD6 !important;
        /* Reduce blue light */
        filter: sepia(0.15) contrast(0.95);
    }
    ```

## 3. UI Component (Editor Agent)
- **File:** `components/ui/theme-settings.tsx`
- **Design:** Grouped "Theme Settings" dropdown or menu.
- **Controls:**
    - **Mode:** Toggle Group [Light | Dark | System]
    - **Comfort:** Switch [Eye Protection] with Eye Icon.
- **Micro-interactions:** Smooth transition (color-fade) to avoid FOUC.

## 4. Integration (Editor Agent)
- **Location:** Main Navigation (`app/page.tsx` and `app/blog/page.tsx`).
- **Placement:** Next to "Sign In" / User Menu.

## 5. Performance & Verification
- **Audit:** Ensure FCP < 1.2s (avoid hydration mismatch).
- **Test:** Verify LocalStorage persistence across refresh.
