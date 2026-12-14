<h1>Proyecto Móvil Multiplataforma – NativeScript con Angular (Módulo 3)</h1>

Aplicación móvil desarrollada con **NativeScript 8** y **Angular**, extendida en el **Módulo 3** para incorporar comunicación con API REST externa, almacenamiento persistente en el dispositivo y manejo global de estado con **NgRx (Redux)**.

## Funcionalidades Implementadas (Módulo 3)

1. **Backend Express + Ngrok (Puntos 1–2):** Servidor REST en Node.js + Express (backend-express/server.js) con CORS y endpoint GET /api/novedades con filtro querystring (?q=), expuesto con Ngrok y configurado en src/app/core/app.config.ts (APP_CONFIG.NGROK_URL).
2. **Consumo de API desde Servicio (Puntos 3–4):** DatosService (src/app/core/datos.service.ts) realiza peticiones HTTP con HttpClient y HttpParams enviando el parámetro de búsqueda y sincronizando Novedades.
3. **Almacenamiento Persistente en Settings (Puntos 5–6):** Settings (src/app/settings/) lee y actualiza el nombre de usuario de forma persistente mediante ApplicationSettings de @nativescript/core.
4. **Gestión de Favoritos y Estado Global con NgRx / Redux (Puntos 7–10):** Novedades permite guardar/quitar favoritos en ApplicationSettings y mostrarlos en Favoritos (src/app/favoritos/). Al pulsar Leer ahora se despacha agregarLeerAhora al Store de NgRx (src/app/core/store/) actualizando reactivamente la lista en Home (src/app/home/).

## Ejecución del Proyecto

1. Iniciar servidor Express (cd backend-express && npm install && node server.js) y túnel Ngrok (ngrok http 3000), actualizando APP_CONFIG.NGROK_URL.
2. Ejecutar la app en Android con: npm install && ns run android
