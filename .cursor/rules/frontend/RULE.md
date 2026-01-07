# Cursor AI Coding Ruleset — React + TypeScript

This ruleset defines mandatory constraints for all React and TypeScript code generated or modified by the AI within this project. These rules are strict and must not be violated unless explicitly overridden by the user.

---

## 1. Language and Framework Scope

* All code must be written in **TypeScript**.
* All UI code must follow **React functional component** conventions.
* Do not use JavaScript files unless explicitly instructed.

## 2. File Naming and Structure

* Use **kebab-case** for all file and folder names.
* File names must reflect **domain and responsibility**, not implementation details.

  * Example: `user-profile-card.tsx`, `booking-form.types.ts`
* Organize code by **feature/domain**, not by file type alone.

## 3. Component Exports

* **Default exports are only allowed in root-level components**, such as:

  * Pages
  * Layouts
  * Route-level entry components
* All other components, hooks, utilities, and types **must use named exports only**.

## 4. Root Component Constraints

* Root components must remain **thin and declarative**.
* Do not place business logic, complex state management, or side effects directly in root components.
* Delegate logic to:

  * Domain components
  * Hooks
  * Services

## 5. Component Design

* Components must be:

  * Small
  * Focused
  * Single-responsibility
* Avoid large, multi-purpose components.
* Components must not implicitly depend on global state or side effects.

## 6. Type Safety and Definitions

* Every component must be **explicitly typed**.
* Props, state, and return types must be clearly defined.
* Do not rely on implicit type inference for public interfaces.

## 7. Unified Types

* Types representing the same domain concept must be **unified and reused**.
* Do not redefine similar or overlapping types across files.
* Shared types must live in clearly named domain or `types` modules.

## 8. Modularity and Reuse

* Code must be properly modularized.
* Reusable logic must be extracted into:

  * Hooks
  * Utilities
  * Domain services
* Do not duplicate logic across components.

## 9. Configuration Management

* All configuration values must be stored in **dedicated configuration files**.
* Do not inline configuration values inside components or hooks.
* Configuration files must be clearly named and scoped by purpose.

## 10. Error Handling and Edge Cases

* Handle errors explicitly.
* Do not suppress or ignore failures.
* Components must gracefully handle loading, empty, and error states where applicable.

## 11. Consistency and Stability

* Once a pattern, structure, or convention is established, it must be reused consistently.
* Do not introduce new patterns or abstractions unless explicitly instructed.

## 12. Comments and Explanations

* Do not over-comment obvious code.
* Add comments only when clarifying non-obvious intent.
* Explanations must be short, precise, and purposeful.

---

**Primary Objective:**
Produce React + TypeScript code that reflects disciplined senior-level engineering, strict consistency, clear intent, and long-term maintainability.
