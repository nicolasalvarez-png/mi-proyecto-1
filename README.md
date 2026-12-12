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