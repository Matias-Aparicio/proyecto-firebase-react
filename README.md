# TiendaReact — Catálogo, Carrito y Panel de Administración con React y Firebase

Aplicación web desarrollada en **React** y **Firebase (Firestore + Authentication)** que implementa un catálogo de productos con filtro de ofertas, gestión CRUD de productos y cupones, sección de equipo desde Firestore, carrito de compras con Context API, rutas protegidas mediante autenticación y diseño responsivo con Flexbox.

---

## Características Principales

### 1. Catálogo y CRUD en Firestore
* **Inicio (`/`)**: Muestra productos en oferta mediante `ItemListContainer` aplicando el filtro `oferta == true` en Firestore.
* **Productos (`/productos`)**: Muestra todo el catálogo de productos desde Firestore.
* **Panel de Administración (`/admin`)**: Ruta protegida que permite:
  * **Crear y editar productos** mediante `ProductoForm` (validación de nombre obligatorio, precio mayor que 0, stock entero mayor o igual que 0 y URL de imagen válida `http://` o `https://`).
  * **Listar y eliminar productos** desde `AdminProductos` con botones **Editar** y **Eliminar**.
  * **Crear y eliminar cupones** en la colección `cupones` desde `AdminCupones` y validarlos en el carrito.
* **Nosotros (`/nosotros`)**: Consulta la colección `equipo` en Firestore y muestra los integrantes del equipo.
* **Estados de carga y error**: Indicadores de carga y mensajes de error ante fallos de red, permisos o consultas a Firestore.

### 2. Carrito de Compras y Autenticación
* **CarritoContext**: Gestiona el estado global del carrito (`agregarAlCarrito`, `eliminarDelCarrito`, `vaciarCarrito`, `totalUnidades`, `subtotal`), controlando que la cantidad agregada no supere el `stock` disponible.
* **AuthContext y Login (`/login`)**: Maneja inicio de sesión, registro de usuarios y cierre de sesión con **Firebase Authentication** (`onAuthStateChanged`).
* **RutaProtegida**: Restringe el acceso a `/admin` si el usuario no está autenticado.

### 3. Diseño Responsivo
* Estructura construida con `display: flex` y `flex-wrap: wrap` para adaptarse a distintos anchos de pantalla sin desbordes.

---

## Tecnologías Utilizadas

* **React** (con Vite y React Router DOM)
* **Firebase Authentication** (Email / Contraseña)
* **Cloud Firestore** (colecciones `productos`, `cupones` y `equipo`)
* **CSS** (Flexbox y estilos responsivos)

---

## Estructura del Proyecto

```text
proyecto-firebase-react/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── src/
    ├── firebase/
    │   └── config.js
    ├── context/
    │   ├── CarritoContext.jsx
    │   └── AuthContext.jsx
    ├── services/
    │   ├── productosService.js
    │   ├── cuponesService.js
    │   └── equipoService.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── RutaProtegida.jsx
    │   ├── ProductoCard.jsx
    │   ├── ItemListContainer.jsx
    │   ├── CarritoPanel.jsx
    │   ├── ProductoForm.jsx
    │   ├── AdminProductos.jsx
    │   └── AdminCupones.jsx
    ├── pages/
    │   ├── Inicio.jsx
    │   ├── Productos.jsx
    │   ├── Nosotros.jsx
    │   ├── Login.jsx
    │   └── PanelAdmin.jsx
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

---

## Instalación y Ejecución Local

### 1. Clonar el repositorio

```bash
git clone [https://github.com/TU_USUARIO/TU_REPOSITORIO.git](https://github.com/TU_USUARIO/TU_REPOSITORIO.git)
cd TU_REPOSITORIO
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto a partir de `.env.example`:

```bash
cp .env.example .env
```

Completa los valores con las credenciales de tu proyecto en la Consola de Firebase:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

### 4. Preparar Firebase (Authentication y Firestore)

1. En la Consola de Firebase, ve a **Authentication → Sign-in method** y habilita **Correo electrónico/contraseña**.
2. Crea una base de datos en **Cloud Firestore** y agrega documentos iniciales en las colecciones:
   * `productos`: `{ nombre, precio, stock, oferta, imagen, categoria }`
   * `cupones`: `{ codigo, descuento, activo }`
   * `equipo`: `{ nombre, rol, bio, foto }`

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Para generar la versión de producción y previsualizarla localmente:

```bash
npm run build
npm run preview
```

---

## Despliegue en Vercel

1. Sube tu código a **GitHub** asegurándote de que `.env` esté excluido en `.gitignore`.
2. Inicia sesión en **Vercel**, haz clic en **Add New → Project** e importa tu repositorio de GitHub.
3. En **Environment Variables**, agrega cada variable `VITE_FIREBASE_*` con su valor correspondiente.
4. Verifica que el archivo `vercel.json` esté en la raíz del proyecto para redirigir las rutas de React Router hacia `index.html`.
5. Haz clic en **Deploy** y comprueba la URL pública generada.

---

## Datos para Entrega en el Aula Virtual

* **URL de despliegue (Vercel):** `https://tu-proyecto.vercel.app`
* **Repositorio de GitHub:** `https://github.com/TU_USUARIO/TU_REPOSITORIO`
* **Usuario Admin y contraseña:** *(indicar aquí el correo y la contraseña de prueba configurados en Firebase Authentication)*