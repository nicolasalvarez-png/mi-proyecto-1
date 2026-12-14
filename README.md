# Mi Proyecto Curso — NativeScript + Angular

Aplicación móvil desarrollada con **NativeScript** y **Angular** a partir de la plantilla `@nativescript/template-drawer-navigation-ng`, implementando navegación lateral (`RadSideDrawer`), módulos con carga diferida (*lazy loading*), inyección de servicios globales, personalización visual por sistema operativo y recursos gráficos nativos.

---

## Cumplimiento de requisitos y ubicación de archivos

| # | Requisito del proyecto | Implementación en `mi-proyecto-curso` | Archivos exactos |
| :--- | :--- | :--- | :--- |
| **1** | **Plantilla Drawer Navigation** | Proyecto inicializado sobre `@nativescript/template-drawer-navigation-ng` con menú lateral activo. | `package.json`<br>`src/app/app.component.html`<br>`src/app/app.component.ts` |
| **2** | **Módulo de funcionalidad (*Feature Module*)** | Módulo independiente `NovedadesModule` que declara sus componentes y configura `NativeScriptCommonModule` y `NativeScriptRouterModule`. | `src/app/novedades/novedades.module.ts` |
| **3** | **Submódulo de enrutamiento** | Definición de rutas internas y carga diferida (*lazy loading*) desde el enrutador principal de la aplicación. | `src/app/novedades/novedades-routing.module.ts`<br>`src/app/app-routing.module.ts` |
| **4** | **Dos componentes navegables** | Componente principal de listado (`NovedadesComponent`) y componente secundario (`DetalleNovedadesComponent`) enlazados mediante `[nsRouterLink]`. | `src/app/novedades/novedades.component.ts`<br>`src/app/novedades/novedades.component.html`<br>`src/app/novedades/detalle-novedades.component.ts`<br>`src/app/novedades/detalle-novedades.component.html` |
| **5** | **Integración en el menú lateral** | Acceso directo **Novedades** agregado al `RadSideDrawer` con su ícono personalizado y detección de ruta activa. | `src/app/app.component.html` |
| **6** | **Servicio global** | Servicio `DatosService` registrado a nivel raíz (`providedIn: 'root'`) que provee los datos consumidos por la vista. | `src/app/core/datos.service.ts` |
| **7** | **Renderizado dinámico con `*ngFor`** | Iteración del arreglo obtenido desde `DatosService` en la vista principal de novedades. | `src/app/novedades/novedades.component.html` |
| **8** | **Estilos específicos por plataforma** | Hojas de estilo independientes para Android e iOS aplicadas automáticamente según el sistema operativo. | `src/app/novedades/novedades.component.android.css`<br>`src/app/novedades/novedades.component.ios.css` |
| **9** | **Recurso gráfico en `App_Resources`** | Ícono personalizado `icono_novedad.png` integrado en los recursos nativos de Android e iOS y referenciado vía `res://icono_novedad`. | `App_Resources/Android/src/main/res/drawable-mdpi/icono_novedad.png`<br>`App_Resources/iOS/Assets.xcassets/icono_novedad.imageset/icono_novedad.png` |
| **10** | **Lógica exclusiva para Android** | Validación mediante `isAndroid` de `@nativescript/core` para asignar dinámicamente el mensaje de plataforma en el componente. | `src/app/novedades/novedades.component.ts` |

---

## Cumplimiento de requisitos — Módulo 2

| # | Requisito del proyecto | Implementación en `mi-proyecto-curso` | Archivos exactos |
| :--- | :--- | :--- | :--- |
| **1** | **Búsqueda con ListView y FlexboxLayout** | Listado filtrado con plantilla anidada estructurada mediante `FlexboxLayout`. | `src/app/novedades/novedades.component.html` |
| **2** | **Navegación a vista de detalle** | Al tocar un elemento del listado, navega pasando su `id` mediante `RouterExtensions.navigate`. | `src/app/novedades/novedades.component.ts`<br>`src/app/novedades/novedades-routing.module.ts`<br>`src/app/novedades/detalle-novedad.component.ts` |
| **3** | **Pull to Refresh en ListView** | Plugin `@nativescript-community/ui-pulltorefresh` registrado y conectado a `agregarElementoAleatorio()`. | `src/app/novedades/novedades.module.ts`<br>`src/app/novedades/novedades.component.html`<br>`src/app/core/datos.service.ts` |
| **4** | **Diálogo de tipo `action`** | Botón en cada fila que despliega `Dialogs.action` y modifica el atributo `categoria` del objeto. | `src/app/novedades/novedades.component.ts`<br>`src/app/novedades/novedades.component.html` |
| **5** | **Notificación Toast** | Mensajes emergentes informativos mediante `@triniwiz/nativescript-toasty`. | `src/app/novedades/novedades.component.ts` |
| **6** | **Two-way binding `[()]`** | Enlace bidireccional con `[(ngModel)]` en el campo de búsqueda y en la edición de descripción en detalle. | `src/app/novedades/novedades.component.html`<br>`src/app/novedades/detalle-novedad.component.ts` |
| **7** | **Validador personalizado (Directiva)** | Directiva Angular `appMinLengthCustom` que valida longitud mínima de 3 caracteres en el buscador. | `src/app/novedades/min-length-custom.directive.ts`<br>`src/app/novedades/novedades.module.ts` |
| **8** | **Detección de gestos** | Eventos `(doubleTap)` y `(longPress)` configurados sobre el ícono interactivo superior. | `src/app/novedades/novedades.component.html`<br>`src/app/novedades/novedades.component.ts` |
| **9** | **Animación en ícono** | Animación programática con `.animate()` (`rotate: 360` y `scale`) al detectar doble toque. | `src/app/novedades/novedades.component.ts` |
| **10** | **Splash screen personalizado (Android)** | Pantalla de bienvenida con fondo sólido `#0F172A` e ícono centrado para Android. | `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml` |

---

## Requisitos del entorno y ejecución

* **Node.js** (versión LTS) y **NativeScript CLI** (`npm install -g nativescript`)
* **JDK 21** (`JAVA_HOME` configurado)
* **Android SDK** (`ANDROID_HOME` configurado) y un emulador AVD activo (probado en `emulator-5554`)

### Comandos para ejecutar el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Verificar entorno de desarrollo Android
ns doctor android

# 3. Compilar y ejecutar en emulador o dispositivo Android
ns run android