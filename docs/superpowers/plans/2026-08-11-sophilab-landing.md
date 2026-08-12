# SophiLab Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished Chinese Next.js landing page that converts university laboratory visitors into motion-simulation consultation leads.

**Architecture:** A static Next App Router shell renders a client landing-page component for GSAP motion. CSS owns layout, responsive typography, and visual tokens; the generated hero image lives in `public/images`.

**Tech Stack:** Next.js, React, TypeScript, GSAP, Lucide, Vitest, Testing Library.

## Global Constraints

- Use SophiLab as the visible brand name.
- Use a dark industrial-scientific visual language in Chinese.
- Keep the desktop hero heading to at most three visual lines and prevent horizontal overflow.
- Include real GSAP scroll motion and keyboard-accessible anchor links.

---

### Task 1: Establish the tested page contract

**Files:**
- Create: `tests/landing-page.test.tsx`
- Create: `components/landing-page.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
expect(screen.getByRole("heading", { name: /为科研而生的沉浸式运动模拟平台/ })).toBeInTheDocument();
expect(screen.getByRole("link", { name: "预约方案咨询" })).toHaveAttribute("href", "#contact");
```

- [ ] **Step 2: Run the test and confirm it fails because the component is missing**

Run: `npm test -- tests/landing-page.test.tsx`

- [ ] **Step 3: Implement the focused page component and styles**

- [ ] **Step 4: Run tests and production build**

Run: `npm test && npm run build`

### Task 2: Verify the rendered user journey

**Files:**
- Modify: `components/landing-page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Start Next.js on localhost and inspect desktop and mobile rendering**
- [ ] **Step 2: Verify the navigation and “预约方案咨询” links route to their in-page destinations**
- [ ] **Step 3: Capture a final desktop screenshot and compare it to the generated hero asset**
