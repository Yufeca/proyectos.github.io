# Cart Service

Microservicio REST para administrar carritos por usuario usando almacenamiento en memoria.

## Ejecutar

```bash
cd services/cart-service
npm install
npm start
```

Puerto predeterminado: `3002`.

## Endpoints

- `GET /health`
- `GET /cart/:userId`
- `PUT /cart/:userId` reemplaza el carrito
- `POST /cart/:userId/items` agrega o combina un producto
- `PATCH /cart/:userId/items/:productId` cambia la cantidad
- `DELETE /cart/:userId/items/:productId` elimina un producto
- `DELETE /cart/:userId` vacía el carrito

Ejemplo:

```bash
curl -X POST http://localhost:3002/cart/user-1/items \
  -H 'Content-Type: application/json' \
  -d '{"productId":1,"quantity":2}'
```
