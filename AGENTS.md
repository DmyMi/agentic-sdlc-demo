# Project: ProductGenius

## Mission
To build a lightweight, resilient e-commerce product listing application that demonstrates "Agentic Engineering" principles.

## Core Architecture
- **Frontend:** Next.js 16 (App Router) hosted on Vercel.
- **Data:** Static Mock Data (`lib/mock-data.ts`) acting as the source of truth.
- **Styling:** Mobile-first Tailwind CSS.

## The "Agentic" Promise
1. **User Stories are Law:** All code must map back to a specific Acceptance Criterion in the User Stories.
2. **Defensive Coding:** The UI must never crash due to missing data (e.g., null images, empty descriptions).
3. **Documentation:** Every major component must have JSDoc comments explaining *why* it exists, not just *what* it does.

## Current Phase
We are currently in **Phase 2: Implementation**. Focus on building the ProductCard and ProductList components.