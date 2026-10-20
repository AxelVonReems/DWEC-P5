# Rick and Morty Character Explorer

Aplicación web estática en español para explorar personajes de Rick and Morty. Permite buscar por nombre, recorrer resultados paginados y consultar los detalles de cada personaje mediante la API pública de Rick and Morty.

## Funcionalidades

- Búsqueda de personajes por nombre, con una espera de 1 segundo tras dejar de escribir antes de consultar la API.
- Paginación basada en los metadatos devueltos por la API, con navegación entre páginas y acceso a los extremos del listado.
- Tarjetas con imagen y nombre de cada personaje.
- Modal con imagen, estado, especie, género, origen y última ubicación.
- Mensajes de carga y error para las consultas del listado y los detalles.
- Diseño adaptable basado en la cuadrícula de Bootstrap.

## Tecnologías

- HTML5 y CSS3.
- JavaScript sin framework.
- [jQuery 3.7.1](https://jquery.com/), cargado desde CDN.
- [Bootstrap 5.3.3](https://getbootstrap.com/), CSS y JavaScript cargados desde CDN.
- [Rick and Morty API](https://rickandmortyapi.com/), como fuente externa de datos.

## Requisitos

- Navegador web moderno.
- Conexión a Internet para cargar las bibliotecas desde CDN y consultar la API.
- No se necesita Node.js, npm ni un proceso de compilación.
- Opcional: Python 3 para iniciar un servidor HTTP local.

## Instalación y ejecución

### Descargar desde GitHub

En GitHub, abre el repositorio, selecciona **Code** y luego **Download ZIP**. Descomprime el archivo y abre `index.html` en un navegador.

### Clonar el repositorio

El remoto configurado actualmente en este proyecto es:

```bash
git clone https://github.com/AxelVonReems/Rick-And-Morty-Character-Explorer.git
cd Rick-And-Morty-Character-Explorer
```

Si el repositorio cambia de nombre en GitHub, utiliza la URL actualizada que aparezca en el botón **Code**.

Después, abre <http://localhost:8000> en el navegador. Este comando solo sirve los archivos estáticos; no instala dependencias ni compila la aplicación. Para detener el servidor, pulsa `Ctrl+C` en la terminal.

## Uso

1. Al cargar la página, se muestra la primera página de personajes.
2. Escribe un nombre en el campo **Buscar personajes...**. La búsqueda se ejecuta después de un segundo sin nuevas pulsaciones y comienza desde la primera página.
3. Usa los controles de paginación para cambiar de página. La búsqueda actual se conserva al navegar.
4. Selecciona una tarjeta para abrir el modal con la información disponible del personaje.
5. Cierra el modal con el botón de cierre.

## API

La aplicación consulta directamente la API pública de Rick and Morty desde el navegador:

- Listado y búsqueda: `https://rickandmortyapi.com/api/character/`, con parámetros `page` y `name`.
- Detalle: `https://rickandmortyapi.com/api/character/{id}`.

La API es una dependencia externa de ejecución; este proyecto no incluye un servidor propio ni almacena sus datos localmente.

## Estructura del proyecto

```text
.
├── index.html                 # Estructura de la página y dependencias CDN
├── script.js                  # Consultas a la API e interacción de la interfaz
├── style.css                  # Estilos y tema visual
├── logo.png                   # Logotipo mostrado en la cabecera
└── README.md                  # Descripción del proyecto
```

## Limitaciones y solución de problemas

- Se requiere acceso a Internet para cargar jQuery y Bootstrap desde sus CDN y para consultar la API.
- Si el navegador bloquea las solicitudes al abrir `index.html` directamente, ejecuta el servidor estático opcional indicado arriba.
- Un fallo de red o de la API en la búsqueda se muestra con el mismo mensaje que un resultado sin personajes; revisa la conexión y vuelve a intentarlo.
- El modal muestra un mensaje de error si no puede cargar los detalles del personaje.
- No hay modo sin conexión, almacenamiento local, base de datos ni backend propio.
- El repositorio no incluye pruebas automatizadas ni una configuración de despliegue.

## Créditos

Los datos e imágenes de personajes son proporcionados por [The Rick and Morty API](https://rickandmortyapi.com/). jQuery y Bootstrap se cargan desde sus respectivos CDNs, indicados en `index.html`.
