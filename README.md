# Catálogo API (Rick and Morty)

Proyecto Angular que consume una API pública con `HttpClient`, modela los datos con interfaces y maneja los estados de carga y error con signals.

## API utilizada

**Rick and Morty API** — https://rickandmortyapi.com

### Endpoints

| Método | Endpoint                                                     | Uso                          |
| ------ | ------------------------------------------------------------ | ---------------------------- |
| GET    | `https://rickandmortyapi.com/api/character?page=1`           | Lista paginada de personajes |
| GET    | `https://rickandmortyapi.com/api/character?page=1&name=rick` | Búsqueda por nombre (extra)  |
| GET    | `https://rickandmortyapi.com/api/character/:id`              | Un personaje por id          |
| POST   | `https://jsonplaceholder.typicode.com/posts`                 | Formulario de prueba (extra) |

### Campos que se muestran

- `id` (para el `track` del `@for`)
- `name`
- `status`
- `species`
- `image`

Se usa también `info.next` e `info.prev` (botones Anterior/Siguiente) e `info.pages`.

## Estructura

```
src/app/
 ├─ interfaces/personaje.interface.ts
 ├─ services/api.service.ts
 └─ components/
     ├─ lista/
     ├─ tarjeta/
     └─ formulario/
```

## Cómo ejecutar el proyecto

```bash
npm install
ng serve
```

Abrir http://localhost:4200

## Capturas

### Lista

![Lista](docs/lista.png)

### Estado de carga

![Cargando](docs/cargando.png)

### Estado de error

![Error](docs/error.png)
