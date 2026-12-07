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

De la respuesta paginada se usa también `info.next` e `info.prev` (botones Anterior/Siguiente) e `info.pages`.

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

## Actividad 4: Enrutamiento

| Ruta            | Página        | Notas                                             |
| --------------- | ------------- | ------------------------------------------------- |
| `/inicio`       | Inicio        | `/` redirige aquí                                 |
| `/catalogo`     | Lista         | Query params `?pagina=2&name=rick`                |
| `/catalogo/:id` | Detalle       | Parámetro recibido con `input.required<string>()` |
| `/formulario`   | Formulario    | POST a JSONPlaceholder                            |
| `/login`        | Login         | Usuario `admin`, contraseña `1234`                |
| `/admin`        | Admin         | Lazy loading + `authGuard` + `cambiosGuard`       |
| `**`            | No encontrado | Página 404                                        |

### Guards

- `authGuard` (CanActivate): sin sesión redirige a `/login`.
- `cambiosGuard` (CanDeactivate): pide confirmación si el formulario de Admin tiene cambios sin guardar.

### Capturas de la actividad 4

#### Menú con la opción activa

![Menú activo](docs/menu-activo.png)

#### Detalle de un personaje

![Detalle](docs/detalle.png)

#### Redirección al login al entrar a /admin sin sesión

![Login](docs/login.png)

#### Panel de administración

![Admin](docs/admin.png)

#### Confirmación al salir con cambios sin guardar

![Confirmación](docs/confirmacion.png)

#### Página 404

![404](docs/404.png)

#### Lazy loading del panel admin (pestaña Network)

![Lazy loading](docs/lazy-loading.png)
