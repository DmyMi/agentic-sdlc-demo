# ProductGenius - Entity Relationship Diagram

```mermaid
erDiagram
    Product {
        uuid id PK
        string name
        text description
        decimal price
        string imageUrl
        string category
        boolean available
        timestamp createdAt
        timestamp updatedAt
    }
```
