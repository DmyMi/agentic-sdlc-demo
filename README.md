# Agentic SDLC Demo: ProductGenius

A comprehensive demonstration of **Agentic Engineering** principles applied to modern software development. This project showcases how to integrate Generative AI into the Software Development Lifecycle (SDLC) through a lightweight, resilient e-commerce product listing application.

## Mission

ProductGenius is designed to demonstrate the shift from traditional AI-assisted coding to strategic, context-aware agentic development.

## Architecture

### Core Stack
- **Frontend:** Next.js 16 (App Router) with TypeScript
- **Styling:** Mobile-first Tailwind CSS
- **Data:** Static mock data (`lib/mock-data.ts`) as the source of truth
- **Deployment:** Optimized for Vercel hosting

### Additional Components
- **MCP Server:** Python-based Model Context Protocol server for database exploration
- **Documentation:** User stories, ERD diagrams, and architectural guidelines

## The Agentic Engineering Approach

This project demonstrates several key principles of agentic development:

### 1. Context Scoping
Instead of relying on monolithic prompts, we use structured context management:
- **`.cursor/rules`** directory for domain-specific coding standards
- **`AGENTS.md`** as the strategic project brief
- Separation of concerns between frontend, backend, and testing rules

### 2. Requirements as Source of Truth
- **User Stories** (`docs/user_stories.md`) follow INVEST criteria
- **ERD Diagrams** (`docs/erd.md`) define data structures before implementation
- All code maps back to specific acceptance criteria

### 3. Human-in-the-Loop Development
- Decomposition of large tasks into verifiable units
- Step-by-step implementation with human verification
- Test-driven development (TDD) workflows

### 4. Multimodal Debugging
- Visual feedback through screenshots
- Context-aware fixes based on actual UI appearance
- Iterative refinement guided by visual results

### 5. Grounded Context with MCP
- Model Context Protocol integration for real database exploration
- Eliminates hallucination by connecting to live data sources
- Secure, read-only database access patterns

## Project Structure

```
agentic-sdlc-demo/
├── AGENTS.md                 # Strategic project brief
├── docs/
│   ├── user_stories.md       # INVEST-compliant user stories
│   └── erd.md                # Entity relationship diagrams
├── product-genius/           # Next.js application
│   ├── src/
│   │   ├── app/             # Next.js App Router pages
│   │   ├── components/      # React components
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductList.tsx
│   │   │   └── PriceChart.tsx
│   │   └── lib/
│   │       └── mock-data.ts # Static product data
│   └── package.json
└── mcp-server/               # Python MCP server
    ├── server.py            # FastMCP server implementation
    └── README.md            # MCP server documentation
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+ (for MCP server)
- Cursor IDE (recommended) or compatible AI coding assistant

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd agentic-sdlc-demo
   ```

2. **Install Next.js dependencies:**
   ```bash
   cd product-genius
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### MCP Server Setup (Optional)

For database exploration capabilities:

1. **Navigate to MCP server directory:**
   ```bash
   cd mcp-server
   ```

2. **Create virtual environment:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the server:**
   ```bash
   python server.py
   ```

See `mcp-server/README.md` for detailed MCP server documentation.

## License

This project is provided as a demonstration and learning resource.
