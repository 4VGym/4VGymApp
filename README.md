# 4V GYM

Aplicación web que gestiona los monitores y las actividades de un gimnasio. Está pensada para usarse en tablet y portátil.

- **Actividades:** muestra cada día con sus tres bloques fijos (10:00 - 11:30, 13:30 - 15:00 y 17:30 - 19:00). Permite añadir, editar y borrar actividades.
- **Monitores:** muestra los monitores en un carrusel, con buscador por nombre. Permite crear, editar y borrar monitores.

Cada tipo de actividad exige un número de monitores distintos (BodyPump 2, Spinning 1) y no se puede borrar un monitor que tenga actividades asignadas.

## Entorno de desarrollo

| Herramienta | Versión |
|---|---|
| Visual Studio Code | con la extensión Angular Language Service (`angular.ng-template`) |
| Node.js | 24.21.0 |
| npm | 11.19.0 |

## Dependencias

| Paquete | Versión | Para qué |
|---|---|---|
| Angular (`core`, `common`, `forms`, `router`...) | 22.3 | Framework de la aplicación |
| Angular CLI | 22.3 | Arrancar, compilar y generar código |
| TypeScript | 6.0 | Lenguaje |
| Bootstrap | 5.3 | Estilos |
| RxJS | 7.8 | Peticiones a la API |
| Express | 5.3 | Servidor de la API de prueba |
| cors | 2.8 | Permitir las peticiones desde la aplicación |
| Prettier | 3.8 | Formato del código |

## Instrucciones para continuar el desarrollo

### Arrancar el proyecto

```bash
git clone https://github.com/4VGym/4VGymApp.git
cd 4VGymApp
npm install
```

Después, en dos terminales:

```bash
npm run mock    # API de prueba en http://localhost:3000
npm start       # aplicación en http://localhost:4200
```

Para compilar la versión final: `npm run build`.

### API de prueba

Está en `mock-api/`. Los datos de ejemplo están en `mock-api/mock-data/` y van del 13 al 19 de diciembre de 2026. La API responde a las altas, cambios y borrados, pero no los guarda: al recargar vuelven los datos originales.

| Ruta | Métodos |
|---|---|
| `/activity-types` | GET |
| `/monitors` | GET, POST |
| `/monitors/{id}` | PUT, DELETE |
| `/activities` | GET (con `?date=dd-MM-yyyy`), POST |
| `/activities/{id}` | PUT, DELETE |

Para usar otra API, cambia la URL al principio de cada servicio, en `src/app/services/`.

### Estructura

```
src/app/
├── models/        clases de los datos de la API
├── services/      peticiones HTTP
├── header/
├── footer/nav/    menú inferior
├── actividades/   página, horario, tarjeta, formulario y calendario
├── monitores/     página, buscador, carrusel, tarjeta y formulario
└── modal/         ventana que usan los dos formularios
```

## Diagrama de componentes Angular

![Diagrama de componentes](docs/diagrama-componentes.png)

[Ver el diagrama de componentes](docs/diagrama-componentes.png)

![Inputs y outputs entre componentes](docs/diagrama-inputs-outputs.png)

[Ver el diagrama de inputs y outputs](docs/diagrama-inputs-outputs.png)
