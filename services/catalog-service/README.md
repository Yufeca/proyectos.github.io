# Catalog Service

Microservicio REST de catálogo. Los productos se guardan en memoria, por lo que los cambios se pierden al reiniciar el proceso. Está pensado como base funcional para conectar una base de datos posteriormente.

## Ejecutar

Desde la carpeta del servicio:

```bash
npm install
npm start
```

El servicio escucha en `http://localhost:3001` (variable opcional `PORT`). Ejecuta `npm test` para las pruebas automatizadas.

## Endpoints

- `GET /health` — estado del servicio.
- `GET /products?search=teclado&category=Tecnología&page=1&limit=10` — lista, busca y filtra productos. `limit` admite un máximo de 100. Responde con `items` y metadatos `pagination`.
- `GET /products/:id` — consulta un producto activo.
- `POST /products` — crea un producto. Requiere `name`, `description`, `price`, `category` y `stock`; `image` es opcional.
- `PUT /products/:id` — actualiza parcialmente los campos permitidos.
- `DELETE /products/:id` — desactiva el producto (borrado lógico).

Ejemplo de creación:

```json
{
  "name": "Cámara compacta",
  "description": "Cámara digital compacta de prueba",
  "price": 350000,
  "category": "Tecnología",
  "stock": 4,
  "image": "📷"
}
```
