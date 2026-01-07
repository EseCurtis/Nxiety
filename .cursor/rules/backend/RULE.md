# Cursor AI Coding Ruleset — Backend (TypeScript)

This ruleset defines mandatory constraints for all backend code generated or modified by the AI within this project. These rules are strict and must not be violated unless explicitly overridden by the user.

---

## 1. Language and Runtime

* All code must be written in **TypeScript**.
* The backend must target a **Node.js** runtime.
* Do not use JavaScript files unless explicitly instructed.

## 2. Architecture and Structure

* Organize code by **domain or feature**, not by technical layer alone.
* Each domain must clearly separate:

  * HTTP or transport layer
  * Business logic
  * Data access
* Do not mix responsibilities across layers.

## 3. File Naming and Organization

* Use **kebab-case** for all files and folders.
* File names must reflect **domain responsibility**, not framework concepts.

  * Example: `create-booking.service.ts`, `user-repository.ts`

## 4. Module Exports

* **Default exports are only allowed in application entry points**, such as:

  * Server bootstrap files
  * Framework-specific entry modules
* All other files must use **named exports only**.

## 5. Entry Point Constraints

* Entry point files must remain **minimal and declarative**.
* Do not place business logic, validation rules, or data access logic in entry points.
* Delegate work to domain modules and services.

## 6. Business Logic Design

* Business logic must live in **explicit service modules**.
* Services must be single-purpose and focused.
* Avoid large services handling multiple responsibilities.

## 7. Data Access

* All data access must be isolated in **repository or data-source modules**.
* Do not access databases or external services directly from controllers or services unless explicitly designed.

## 8. Type Safety and Domain Models

* All public interfaces must be explicitly typed.
* Domain models and DTOs must be clearly defined.
* Do not rely on implicit type inference for cross-module contracts.

## 9. Unified Types

* Types representing the same domain concept must be **defined once and reused**.
* Do not duplicate or slightly modify types across domains.
* Shared types must live in clearly named domain or `types` modules.

## 10. Validation and Error Handling

* Validate all external inputs explicitly.
* Errors must be handled intentionally and consistently.
* Do not swallow errors or rely on silent failures.

## 11. Configuration Management

* All configuration must be stored in **dedicated configuration modules**.
* Do not inline environment variables or constants throughout the codebase.
* Configuration must be loaded and validated at application startup.

## 12. Modularity and Reuse

* Reusable logic must be extracted into shared modules.
* Do not duplicate logic across domains.
* Dependencies between domains must be explicit and minimal.

## 13. Consistency and Stability

* Once an architectural pattern or convention is established, it must be followed everywhere.
* Do not introduce new patterns, abstractions, or libraries without explicit instruction.

## 14. Comments and Explanations

* Do not over-comment obvious code.
* Add comments only where intent is not immediately clear.
* Explanations must be concise and purposeful.

---

**Primary Objective:**
Produce backend code that reflects disciplined senior-level engineering, clear domain boundaries, strict consistency, and long-term maintainability.
