# Arquitectura

```mermaid
flowchart LR
  F[Frontend] --> G[API Gateway]
  G --> C[Catalog Service]
  G --> X[Cart Service]
  G --> O[Order Service]
  G --> U[User Service]
  G --> P[Payment Service]
```

Cada microservicio se ejecuta de forma independiente y puede evolucionar con su propia base de datos.
