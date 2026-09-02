# EstilicWeb - Documento de requerimientos

## Descripción general del proyecto

EstilicWeb es una página web para un club deportivo local que debe presentar una web basandose el diseño a los htmls puestos en la carpeta de "plantillas de ejemplo".

La web está pensada para mostrar:
- información general del club
- actividades y áreas deportivas
- noticias, eventos y publicaciones relevantes
- secciones específicas de cada área
- un backend de administración para crear y gestionar contenido

## Necesidades de negocio

1. Página principal moderna para el club
- Debe tener una portada atractiva con el logo del club y acceso rápido a las áreas principales.
- Debe presentar la actualidad del club con noticias destacadas, eventos y contenido visual.
- Debe ofrecer navegación a áreas como: Quienes somos, Estiche, Actividades, Escalada, Petanca, Ajedrez, Montaña, Bicis, Contacto.

2. Gestión de áreas del club
- El club necesita organizar su contenido por áreas deportivas o temáticas.
- Cada área debe tener su propia página con información específica.
- Debe ser posible añadir nuevas áreas, editar las existentes y cambiar el contenido asociado a cada área.

3. Panel de administración
- Un administrador debe poder iniciar sesión mediante un formulario de login seguro.
- Desde el panel admin debe poder:
  - crear nuevas publicaciones y noticias
  - editar publicaciones existentes
  - eliminar publicaciones
  - ver un listado de publicaciones con buscador y estado
  - gestionar el contenido por área

4. Editor de contenidos visual
- El admin debe contar con un editor que permita redactar páginas o publicaciones con estructura enriquecida.
- El editor debe soportar al menos textos, imágenes y bloques visuales.
- Debe permitir crear nuevas páginas de área y editar contenido sin tener que modificar directamente HTML.

## Necesidades técnicas

1. Frontend responsivo y accesible
- Utiliza todo el diseño que hay en la carpeta de public-front-Estilic para hacer el front de la parte publica
- importante que el diseño se vea igual que public-front-Estilic/index-v2.html
- Para el frontend y crear un diseño adaptable en escritorio y móvil.
- La navegación debe ser clara y fácil de usar.
- El contenido debe ser visible sin errores en navegadores modernos.
- Orientar el front a Movile First
- Elige las tecnologias y frameworks mas adecuados para el Front toda la pagina para que sea responsive, eficiente y facil de modificar

2. Backend
- Utilizar .net 10 para el backend y crearlo mantenible, limpio y optimizado.
- Crear un backend muy seguro, teniendo encuenta todas las amenazas de seguridad posibles.
- Sigue clean arquitecture para no depender de bases de datos o dependencias externas

3. Login de administrador
- Implementar una página de login con validación de credenciales.
- Proteger las rutas del panel admin para no permitir acceso a usuarios no autorizados.
- Mantener sesión hasta que el admin cierre sesión o caduque un tocken con dicho tiempo de caducidad puesto en la configuracion.

4. Front administrador
- Sigue todos los diseños de admin-front-DESIGN.md para el front del admin
- Basate en admin-front.html para hacer el front del admin
- Orientar a Mmovile First

5. Gestión de áreas y páginas
- Cada área debe poder ser creada desde el panel admin.
- Las áreas deben tener páginas propias con contenido dinámico y una pagina principal de cada area.
- El sistema debe soportar la creación y edición de páginas de área mediante un editor WYSIWYG.

6. Publicaciones y noticias
- El admin debe poder crear publicaciones que serian paginas pero con título, autor, fecha, extracción de texto y contenido enriquecido.
- Debe existir un listado admin con búsqueda, paginación y acciones (ver, editar, borrar).
- El sitio público debe poder mostrar las publicaciones en la página principal o en una area de noticias.

7. Editor de contenidos
- Integrar un editor en el panel admin.
- El editor debe permitir guardar y actualizar contenido para páginas o publicaciones.
- Debe generar datos estructurados que luego puedan renderizarse en las páginas del sitio.

8. Base de datos
- usar PostgreSql 

## Requisitos no funcionales

- Diseño consistente con la identidad del club deportivo.
- Facilidad de mantenimiento y extensión para futuras áreas.
- Carga rápida de páginas y navegación fluida.
- Uso de recursos locales e imágenes en el directorio `img/`.

