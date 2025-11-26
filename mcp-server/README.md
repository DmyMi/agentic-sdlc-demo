# Product Genius MCP Server (Python)

A simplified Model Context Protocol (MCP) server built with Python and FastMCP that provides read-only access to the Product Genius SQLite database. This server supports only SELECT queries, table listing, and table schema inspection for secure database exploration.

## Features

- **Read-Only Access**: Only SELECT queries are allowed for security
- **Table Discovery**: List all available tables in the database
- **Schema Inspection**: View detailed schema information for any table
- **Product Genius Focused**: Prompt template designed for Product Genius database exploration
- **Secure**: Input validation and SQL injection prevention
- **Simple API**: Uses FastMCP for clean, declarative tool definitions

## Prerequisites

- Python 3.10 or higher
- `uv` package manager (recommended) or `pip`

## Installation

### Using `uv` (Recommended)

1. Install `uv` if you haven't already:
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```

2. Navigate to the project directory:
   ```bash
   cd mcp-server-python
   ```

3. Create virtual environment and install dependencies:
   ```bash
   uv venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   uv pip install -r requirements.txt
   ```

### Using `pip`

1. Navigate to the project directory:
   ```bash
   cd mcp-server-python
   ```

2. Create virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Database Setup

The server uses a file-based SQLite database (`product-genius.sqlite3`) relative to the server file.

### Initializing the Database

1. **Create and initialize the database:**
   ```bash
   sqlite3 product-genius.sqlite3 < schema.sql
   sqlite3 product-genius.sqlite3 < seed-data.sql
   ```

   Or in one command:
   ```bash
   sqlite3 product-genius.sqlite3 < schema.sql && \
   sqlite3 product-genius.sqlite3 < seed-data.sql
   ```

## Usage

### Running the Server

The server uses HTTP transport (Streamable HTTP protocol):

```bash
python server.py
```

Or using `uv`:
```bash
uv run server.py
```

The server will start on `http://127.0.0.1:8000` and be available for MCP clients to connect via HTTP.

**MCP Endpoint**: `http://127.0.0.1:8000/mcp`

You can test the server is running by checking:
```bash
curl http://127.0.0.1:8000/mcp
```

### Available Tools

#### 1. `read_query`
Execute a SELECT query to retrieve data from the database.

**Parameters:**
- `query` (string, required): The SELECT SQL query to execute

**Example:**
```python
{
  "name": "read_query",
  "arguments": {
    "query": "SELECT * FROM products LIMIT 10"
  }
}
```

**Security:** Only SELECT queries are allowed. Any other SQL statement will be rejected.

#### 2. `list_tables`
List all tables available in the database.

**Parameters:** None

**Example:**
```python
{
  "name": "list_tables",
  "arguments": {}
}
```

#### 3. `describe_table`
View schema information for a specific table.

**Parameters:**
- `table_name` (string, required): Name of the table to describe

**Example:**
```python
{
  "name": "describe_table",
  "arguments": {
    "table_name": "products"
  }
}
```

### Available Prompts

#### `product-genius-explorer`
A guided prompt template that helps users understand how to explore the Product Genius database.

**Parameters:** None

## Security Considerations

1. **Read-Only Operations**: Only SELECT queries are allowed. INSERT, UPDATE, DELETE, and DDL statements are blocked.
2. **Input Validation**: Table names are validated to prevent SQL injection (alphanumeric and underscores only, must start with a letter).
3. **Error Handling**: Query errors are caught and returned as proper errors without exposing sensitive information.

## Architecture

- **Python 3.10+**: Modern Python with type hints
- **FastMCP**: FastMCP library (v2.13.0+) for clean, declarative MCP server implementation
- **SQLite3**: Python's built-in sqlite3 module for database access
- **HTTP Transport**: Streamable HTTP protocol for MCP communication (recommended for web services)
