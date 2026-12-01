# Pandiwi 3D · Evaluación Sumativa 2 (DSY2202)

**Proyecto académico individual | Duoc UC | Desarrollo Full Stack II | Experiencia 2, Semana 6**

Esta versión **continúa la tienda Pandiwi 3D de la Semana 3**, conservando su temática, colores, productos e imágenes, pero trasladando el desarrollo a **Angular 21.2.1, TypeScript y componentes standalone**. Está organizada según las instrucciones y pauta de las semanas 4 a 6.

> ⚠️ **Solo demostración académica**. No existe backend, registro de usuarios real, seguridad de servidor ni cobros. Las cuentas son públicas y los datos se almacenan solo en el navegador. No usar información personal auténtica.

## Requisitos previos en Windows

- [Node.js](https://nodejs.org/) y npm compatibles con Angular 21 (Node 22 LTS recomendado).
- Visual Studio Code y Google Chrome.
- Conexión a internet **durante `npm install`** para descargar las dependencias y para cargar Bootstrap desde CDN.

## Instalar y ejecutar

1. Extrae el ZIP; abre la carpeta **Pandiwi3D-Angular-S6** en VS Code (debe verse `package.json`).
2. Abre **Terminal > Nuevo terminal** y ejecuta:

```powershell
node -v
npm -v
npm install
npm start
```

3. Abre **http://localhost:4200/**. Si `npm start` abre Chrome automáticamente, usa esa pestaña.

**Importante:** no inicies esta versión con `py -m http.server`. Ese servidor era para HTML estático de Semana 3; Angular necesita `npm start` / `ng serve` para desarrollar.

### Accesos de demostración

| Rol | Correo | Clave |
|---|---|---|
| Cliente | `cliente@pandiwi.demo` | `Cliente123!` |
| Administrador | `admin@pandiwi.demo` | `Admin123!` |

El formulario de registro crea **fichas de cliente ficticias** para la evaluación, pero **no crea credenciales reales de inicio de sesión** ni guarda la contraseña.

## Verificar compilación, pruebas y documentación

En una terminal ubicada en la carpeta del proyecto:

```powershell
npm run build
npm run test:ci
npm run docs:build
npm run docs:serve
```

- `npm run build`: comprueba que TypeScript y las plantillas Angular compilen.
- `npm run test:ci`: ejecuta Jasmine + Karma en ChromeHeadless sin quedarse observando cambios.
- `npm run docs:build`: genera la carpeta `documentation/` mediante Compodoc.
- `npm run docs:serve`: abre la documentación en **http://localhost:8080/** (mientras la terminal siga activa).

En caso de error de ChromeHeadless, verifica que Chrome esté instalado o configura la variable `CHROME_BIN` a su ejecutable. En PowerShell, por ejemplo:

```powershell
$env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run test:ci
```

Se incluyen **6 pruebas unitarias Jasmine** en `src/app/utils/validadores.spec.ts` (más que las 4 exigidas por las instrucciones específicas). Hay que ejecutarlas en tu equipo y comprobar el resultado real.

## Funcionalidades y relación con la pauta

| Requisito | Dónde se demuestra |
|---|---|
| Angular, componentes, HTML y CSS migrados | `src/app/pages/`, `src/app/components/`, `src/styles.css` |
| Bootstrap GRID 12 columnas, 3 tamaños | `.col-12`, `.col-md-6`, `.col-lg-4` del catálogo y formularios |
| ngIf, ngFor, ngModel y variables TypeScript | `catalogo.component.html/.ts` y otras vistas |
| Comunicación padre/hijo | `<app-tarjeta-producto [producto] ... (agregar)>` |
| Servicios y rutas | `src/app/services/`, `src/app/app.routes.ts` |
| Dos roles con privilegios distintos | `auth.service.ts`, `rol.guard.ts` |
| Login, registro, recuperar, perfil | Componentes en `src/app/pages/` |
| Formularios reactivos con validaciones | `registro.component.ts`, `login.component.ts`, `perfil.component.ts` |
| Compras ficticias y CRUD | `tienda.service.ts`, `catalogo.service.ts`, `administrador.component.ts` |
| Jasmine + Karma | `validadores.spec.ts`, `npm run test:ci` |
| JSDoc + Compodoc | Bloques `/** */`, scripts `docs:*` |

### Las 6 pruebas que debes enseñar

1. Contraseña válida: 6 a 18 caracteres con mayúscula, número y símbolo.
2. Contraseña inválida: ausencia de requisitos o largo fuera del rango.
3. Edad mínima: 13 años cumplidos, rechazo de menores y fecha inválida.
4. Igualdad de contraseña y confirmación.
5. Stock suficiente e insuficiente.
6. Cálculo del total de la compra.

## Guía para la grabación en Kaltura

1. **Presentación:** identifica la Sumativa 2 y Pandiwi 3D.
2. **Aplicación:** ejecuta `npm start`; enseña catálogo, filtros y detalle.
3. **Roles:** ingresa como cliente, compra ficticiamente; entra como administrador y modifica catálogo, fichas y pedidos.
4. **Formularios reactivos:** prueba una contraseña incorrecta, una correcta y una edad inferior a 13 años; enseña mensajes visibles.
5. **Angular:** muestra rutas, servicios, `*ngIf`, `*ngFor`, `ngModel`, componente reutilizable y comunicación padre-hijo.
6. **Responsividad:** usa F12 y vista móvil de Chrome; muestra celular, tablet y escritorio.
7. **Pruebas:** ejecuta `npm run test:ci` y muestra en terminal el resultado real.
8. **Documentación:** ejecuta `npm run docs:serve`, abre http://localhost:8080 y muestra componentes y servicios documentados.
9. **Gestión:** muestra commits en GitHub y tablero Trello actualizado.

## Entrega al AVA

- ZIP del **código fuente Angular**, con `package.json`, `angular.json`, `tsconfig*.json`, `src/`, `public/`, scripts y documentación escrita.
- Enlaces **GitHub**, **Trello** y **grabación Kaltura**.
- Para un ZIP pequeño no incluyas `node_modules`, `dist`, `.angular` ni `coverage`; las dependencias se vuelven a instalar con `npm install`.
- La documentación técnica generada (`documentation/`) puede anexarse al ZIP una vez ejecutado Compodoc, si el tamaño lo permite; su generación queda documentada en los scripts.

## Limitación de comprobación de este paquete

Se comprobó que todos los TypeScript se pueden analizar sintácticamente. **No se ejecutaron aquí la compilación Angular, Jasmine/Karma ni Compodoc**, porque este entorno no tiene los paquetes instalados y no puede conectarse al registro npm. Ejecuta los comandos en Windows antes de entregar y revisa cualquier mensaje de error que aparezca. No presentes pruebas como aprobadas sin comprobarlo.

Consulta también `DOCS.md`, `ESTRUCTURA.md` y `PRACTICA.md`.
