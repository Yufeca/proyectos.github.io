# Tienda Online con Arquitectura de Microservicios

Proyecto base para una tienda online desplegable en GitHub Pages o mediante contenedores Docker.

## Estructura

- `frontend/`: interfaz web estática
- `gateway/`: API Gateway Node.js
- `services/catalog-service/`: catálogo de productos
- `services/cart-service/`: carrito de compras
- `services/order-service/`: creación y consulta de pedidos
- `services/user-service/`: registro e inicio de sesión
- `services/payment-service/`: simulación de pagos
- `docker/`: configuración de contenedores
- `docs/`: arquitectura y API

## Inicio rápido

```bash
docker compose -f docker/docker-compose.yml up --build
```

Frontend: `http://localhost:8080`

API Gateway: `http://localhost:3000`
