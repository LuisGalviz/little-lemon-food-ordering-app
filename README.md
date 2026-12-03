# Little Lemon Food Ordering App

Proyecto de React Native con Expo para el capstone **Little Lemon Food Ordering App** de Meta/Coursera.

## Wireframes

El archivo de wireframes muestra el onboarding, la pantalla de inicio y el perfil. Se incluye en JPG y SVG:

- `wireframe.jpg`
- `wireframe.svg` (fuente editable)

## Funcionalidades

- Onboarding inicial con nombre, apellido, correo y teléfono. El botón para continuar permanece deshabilitado hasta completar los campos y usar un correo válido.
- Inicio con descripción de Little Lemon, búsqueda de platos, filtros por categoría y menú con descripción y precio.
- Perfil precargado desde el onboarding, editable y persistente entre reinicios mediante AsyncStorage.
- Cierre de sesión con confirmación y eliminación del perfil guardado en el dispositivo.
- Navegación de Expo Router en stack entre Inicio y Perfil, con acción Atrás.

## Ejecutar

Requiere Node.js 22.13 o superior.

```bash
npm install
npx expo start
```

Para abrir la versión web:

```bash
npx expo start --web
```

También puedes usar Expo Go en un teléfono y escanear el QR que muestra Expo.

## Decisiones de implementación

- React Native y Expo permiten ejecutar el mismo proyecto en Android, iOS y web.
- Expo Router presenta las pantallas y mantiene la navegación en stack.
- AsyncStorage conserva el perfil localmente y permite restaurarlo al abrir de nuevo la app.
- La carta usa datos de ejemplo locales, por lo que no depende de un servicio externo.

## Entrega en Coursera

Sube este directorio a un repositorio de GitHub, incluido `wireframe.jpg`. En la tarea de Coursera, agrega el nombre del proyecto y la URL del repositorio, revisa la vista previa y envíala. Después completa las dos revisiones de pares requeridas por la plataforma.

## Sugerencia de mejora para la revisión por pares

Agregar favoritos y una lista de pedidos permitiría guardar platos para más tarde y continuar una selección en otra sesión.
