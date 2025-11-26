#!/usr/bin/env python3
"""
Product Genius MCP Server for Database Queries

This server provides read-only access to the Product Genius SQLite database via HTTP.
It supports:
- SELECT queries for data retrieval
- Table listing and schema inspection
- Product Genius focused prompt templates

Security: Only SELECT queries are allowed to prevent data modification.
"""

import json
import sqlite3
from typing import Any
from pathlib import Path

from fastmcp import FastMCP

# Initialize FastMCP server
mcp = FastMCP(name="product-genius-mcp-server")

# Database path
DB_PATH = Path("./product-genius.sqlite3")


def get_db_connection() -> sqlite3.Connection:
    """Get a connection to the SQLite database."""
    return sqlite3.connect(DB_PATH)


def format_prompt_template() -> str:
    """Generate the prompt template for Product Genius database exploration."""
    return """
Welcome to the Product Genius Database Explorer! 🛒

I'll help you explore the Product Genius database and answer questions about:
- Products and inventory
- Product details and descriptions
- Product categories and availability
- Product pricing and analytics

Available Operations:
1. **List Tables**: Discover what tables are available in the database
2. **Describe Table**: Understand the structure and columns of any table
3. **Query Data**: Execute SELECT queries to retrieve and analyze data

Let's start by exploring the database structure. You can:
- Ask me to list all available tables
- Request the schema of any specific table
- Query product information, filter by category, check availability, or analyze pricing

What would you like to explore first?
""".strip()


@mcp.tool()
async def read_query(query: str) -> str:
    """Execute a SELECT query to retrieve data from the database.
    
    Only SELECT statements are allowed for security.
    
    Args:
        query: The SELECT SQL query to execute
        
    Returns:
        JSON string containing the query results
    """
    # Security: Only allow SELECT queries
    normalized_query = query.lower().strip()
    if not normalized_query.startswith("select"):
        raise ValueError(
            "Only SELECT queries are allowed. This is a read-only database interface."
        )
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(query)
        rows = cursor.fetchall()
        columns = [description[0] for description in cursor.description] if cursor.description else []
        conn.close()
        
        # Convert rows to list of dictionaries
        result = [dict(zip(columns, row)) for row in rows]
        return json.dumps(result, indent=2, default=str)
    except Exception as e:
        raise ValueError(f"Query execution failed: {str(e)}")


@mcp.tool()
async def list_tables() -> str:
    """List all tables available in the Product Genius database.
    
    Returns:
        JSON array of table names
    """
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(
            "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
        )
        tables = [row[0] for row in cursor.fetchall()]
        conn.close()
        
        return json.dumps(tables, indent=2)
    except Exception as e:
        raise ValueError(f"Failed to list tables: {str(e)}")


@mcp.tool()
async def describe_table(table_name: str) -> str:
    """View schema information for a specific table.
    
    Args:
        table_name: Name of the table to describe (alphanumeric and underscores only)
        
    Returns:
        JSON string containing table schema information
    """
    # Basic SQL injection prevention - only allow alphanumeric and underscore
    if not table_name.replace("_", "").isalnum() or not table_name[0].isalpha():
        raise ValueError(
            "Invalid table name. Only alphanumeric characters and underscores are allowed, "
            "and it must start with a letter."
        )
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute(f"PRAGMA table_info({table_name})")
        columns = [description[0] for description in cursor.description]
        rows = cursor.fetchall()
        conn.close()
        
        if not rows:
            raise ValueError(f"Table '{table_name}' not found in the database")
        
        # Convert rows to list of dictionaries
        result = [dict(zip(columns, row)) for row in rows]
        return json.dumps(result, indent=2, default=str)
    except ValueError:
        raise
    except Exception as e:
        raise ValueError(f"Failed to describe table: {str(e)}")


@mcp.prompt()
async def product_genius_explorer() -> list[dict[str, Any]]:
    """A prompt to help explore the Product Genius database structure and data.
    
    Returns:
        List of messages for the prompt
    """
    return [
        {
            "role": "user",
            "content": [{"type": "text", "text": format_prompt_template()}],
        }
    ]


def main():
    """Initialize and run the MCP server."""
    try:
        # Run the server with HTTP transport
        # This allows HTTP-based MCP communication using Streamable HTTP protocol
        mcp.run(
            transport="http",
            host="127.0.0.1",
            port=8000
        )
    except KeyboardInterrupt:
        # Gracefully handle Ctrl+C shutdown
        print("\nShutting down server...")
        exit(0)
    except Exception as e:
        # Handle other exceptions
        print(f"Server error: {e}")
        exit(1)


if __name__ == "__main__":
    main()
