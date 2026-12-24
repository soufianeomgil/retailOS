# RetailOS — Engineering Handbook

## 1. Project Overview

RetailOS is a retail management system for a women's retail business in Morocco.

The initial business sells handbags and accessories. The architecture must allow future expansion into jewelry, additional product categories, and multiple physical stores.

**Business context**
- Country: Morocco
- Currency: MAD
- Initial stores: One
- Initial users: One administrator
- Initial sales channel: Physical store
- Product inventory: Track each sellable variant separately.

## 2. Technology Stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- shadcn/ui
- MongoDB
- Mongoose
- Auth.js
- Zod
- Vitest
- Playwright

Do not install additional dependencies without explaining why they are needed.

## 3. Engineering Principles

- Prefer simple, maintainable solutions.
- Use TypeScript strictly.
- Avoid unnecessary abstractions.
- Keep business logic separate from UI components.
- Validate all external input.
- Handle errors explicitly.
- Never expose secrets or private credentials.
- Never trust client-side authorization.
- Write tests for critical business operations.

## 4. Architecture

Use a modular monolith.

Keep business modules separated by responsibility:
- Products
- Inventory
- Sales
- Purchasing
- Suppliers
- Expenses
- Customers
- Analytics
- Authentication
- Audit logs

Avoid microservices at this stage.

## 5. Product and Inventory Rules

A Product represents a general product design.

A ProductVariant represents an individually sellable version of that product.

Example:

Product: Classic Handbag

Variants:
- Black — SKU BAG-001-BLK
- Brown — SKU BAG-001-BRN
- Beige — SKU BAG-001-BGE

Each variant must have its own SKU, price, cost, and inventory record.

Inventory changes must be recorded through stock movements.

Never modify stock quantities directly without recording the corresponding movement.

Prevent negative stock unless an explicitly approved business rule allows it.

## 6. Financial Rules

- Store monetary amounts as integer centimes.
- Never use floating-point arithmetic for financial calculations.
- Preserve historical sale prices and costs in sale records.
- Revenue, cost of goods sold, gross profit, and operating expenses must be calculated consistently.
- Never silently overwrite completed financial transactions.

## 7. Data Integrity

- Use database transactions for operations that modify multiple related records.
- Prevent duplicate checkout processing.
- Use appropriate MongoDB indexes.
- Preserve transaction history.
- Use audit logs for important administrative actions.

## 8. Security

- Validate inputs on the server.
- Enforce authentication and authorization server-side.
- Keep secrets in environment variables.
- Never commit `.env` files or credentials.
- Never expose database credentials to browser code.

## 9. Claude Code / AI Assistant Rules

Before changing code:

1. Inspect the existing implementation.
2. Understand the relevant dependencies.
3. Explain the proposed approach.
4. Identify possible risks.

When implementing:

1. Make focused changes.
2. Follow existing project conventions.
3. Avoid unrelated modifications.
4. Run relevant tests and checks.
5. Report exactly what changed.

Never delete important data, change financial logic, modify database schemas, or perform destructive operations without explicit approval.

## 10. Development Workflow

Follow this sequence:

1. Understand the requirement.
2. Inspect the existing code.
3. Propose a solution.
4. Implement incrementally.
5. Validate with tests.
6. Review security and data integrity.
7. Summarize changes and remaining risks.

Do not implement entire modules in one giant operation.

## 11. Critical Business Logic Rules

### Inventory Integrity
- Inventory must never be modified without a corresponding stock movement.
- Every stock movement must have a reference, type, quantity, timestamp, and responsible user.
- Use database transactions for stock-changing operations.
- Prevent negative inventory unless explicitly authorized by a documented business policy.
- Inventory adjustments must preserve the movement history.

### Sales Integrity
- Completed sales must be immutable through normal application workflows.
- Corrections must use refunds, returns, or reversal records.
- Preserve product name, SKU, quantity, selling price, cost, and discount as historical snapshots.
- Prevent duplicate checkout processing through idempotency controls.
- Ensure sale creation and inventory deduction are atomic.

### Financial Integrity
- Store money as integer centimes.
- Never calculate financial totals using JavaScript floating-point arithmetic.
- Define rounding rules explicitly.
- Distinguish revenue, cost of goods sold, gross profit, expenses, and net operating result.
- Never silently rewrite historical financial records.

## 12. Next.js Development Rules

- Prefer Server Components by default.
- Use Client Components only when browser interactivity is necessary.
- Use Server Actions for appropriate internal mutations.
- Use Route Handlers for webhooks and external HTTP integrations.
- Keep business logic in module services, not inside UI components or Server Actions.
- Use React Query only when client-side server-state management provides a clear benefit.
- Never expose server-only modules to client components.

## 13. Testing and Quality Assurance

- Test important business calculations independently.
- Test stock changes and checkout behavior.
- Test validation and authorization failures.
- Test concurrent checkout scenarios.
- Run lint and relevant tests after small changes.
- Run the complete build and test suite before feature completion and deployment.
- Include a manual verification checklist for important features.

## 14. AI Assistant Change Policy

Before modifying files:
- Inspect the existing code and project instructions.
- Identify affected modules and dependencies.
- Explain the implementation plan.
- Ask for approval before destructive or financially sensitive changes.

After modifying files:
- Summarize changes in three bullets maximum: What, Why, How to test.
- Identify tests that were executed and their actual results.
- Disclose unresolved issues and assumptions.
- Never claim that tests passed without executing them.

# Project Rules - DO NOT BREAK THESE


## Code Style
- Use `async/await`, no .then chains
- Use Server Actions in `app/actions/` for mutations, NO API routes unless needed for webhooks
- Use `zod` for all form validation
- Use `next/image` for images, NEVER `<img>`
- Use `next/link` for navigation, NEVER `<a href>`
- File naming: kebab-case for files, PascalCase for components

## What to NEVER Do
- NEVER use `useEffect` for fetching data - use Server Components 
- NEVER put secrets in client components
- NEVER install a new package without asking me first
- NEVER delete a file without asking
- NEVER use `console.log` in production code - use proper error handling
- NEVER create a new API route if a Server Action works

## Workflow
- After every change: run `npm run build` and `npm run lint`
- If build fails, fix it yourself until it passes
- Always create a test or at least a manual test checklist
- Explain changes in 3 bullets max: What, Why, How to test
- Keep components small: under 200 lines. If bigger, split it.

## Folder Structure
- `app/` - routes only
- `app/actions/` - server actions
- `components/ui/` - shadcn components, DO NOT EDIT THESE
- `components/` - custom components
- `lib/` - utils, db, auth
- `types/` - shared TypeScript types