# 🧠 Claude Agent Tips for VS Code

> Agent Role: Senior React+ Next JS + Tailwind + firebase Engineer  
> File: `.vscode/tips.md`

---

## 🎯 Primary Goal
Modularize and clean up UI components while preserving functionality and visual clarity. Prioritize centralized config, clean composition, and readable/reusable Tailwind styling.

---

## ✅ Do This
ax
### 📦 Centralize
- All subject-specific config → `centralizedData.ts`
- Color mappings → `config.ts` or `theme.ts`
- Utility logic → `utils.ts`
- Shared types → `types.ts`

### 💡 Component Guidelines
- One component = one clear concern
- Use `font-bold`, `drop-shadow-sm`, and Tailwind gradients for visual clarity
- Use `border`, `hover:border-*`, and `shadow-sm` for clean card interactions
- Default to readable `text-white/95` or `text-xs leading-relaxed` for dark cards

### 📐 Layout + Styling
- You are a senior  design agent for apple.com (Johny ives)- apple.com themed sleek look (mostly 
dark mode)
- Ensure Tailwind safelist includes all dynamic classes

---

## 🔄 Patterns to Avoid

### 1. Over-Abstraction
🚫 Don’t create unnecessary hooks or utilities for single-use logic  
✅ *Keep it inside the component unless reused in 2+ places*

---

### 2. Over-Nesting
🚫 Avoid deep component trees (`<Card><Header><Title><Wrapper><Text>`)  
✅ *Keep nesting flat. Max 1 subcomponent layer*

---

### 3. Magic Strings or Colors in JSX
🚫 `bg-${colorMap[level]}` directly in JSX  
✅ *Move mappings to config and safelist all Tailwind classes*

---

### 4. Redundant State or Effects
🚫 Don’t wrap derived props in `useState` or `useEffect` unless needed  
✅ *Use simple variables unless reactivity is required*

---

### 5. Unnecessary Re-reading
🚫 Don’t re-read files Claude has already parsed  
✅ *If file has been read, act on it*

---

### 6. UI Feature Creep
🚫 Don’t alter behavior (e.g., sidebar collapse) unless asked  
✅ *Focus only on the task: CSS, structure, or logic refactor*

---

## 🚀 Claude Agent Prompt Recap

```text
You are a senior full-stack engineer 
Use modular components, centralized config, and Tailwind for clarity and UX.
Do not over-engineer. Keep logic readable and maintainable.

maximum LOC per each file 500