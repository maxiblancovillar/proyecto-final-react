# EcoBolsas - Proyecto Final React

EcoBolsas es un eCommerce de bolsas reutilizables (friselina y algodón) para comercios y emprendimientos. Es el proyecto final del curso de React de Talento Tech.

Los visitantes pueden recorrer el catálogo, buscar productos y armar un carrito. Los usuarios registrados además pueden entrar a un panel de gestión para agregar, editar y eliminar productos, que se guardan en Firebase.

**Deploy:** [https://superb-pithivier-0db7b5.netlify.app](https://superb-pithivier-0db7b5.netlify.app)

## Tecnologías

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) para la navegación
- [Firebase](https://firebase.google.com/): Authentication (login y registro) y Firestore (base de datos de productos)
- [React-Bootstrap](https://react-bootstrap.github.io/) con el tema [Bootswatch Minty](https://bootswatch.com/minty/) para la grilla responsive y los componentes
- [styled-components](https://styled-components.com/) para los estilos de algunos componentes (Header, Footer y tarjeta de producto)
- [React Icons](https://react-icons.github.io/react-icons/) para los íconos de los botones
- [React Helmet Async](https://github.com/staylor/react-helmet-async) para el título y la descripción de cada página
- [React Toastify](https://fkhadra.github.io/react-toastify/) para los avisos de éxito y error
- [Imgbb](https://api.imgbb.com/) para subir las imágenes de los productos

## Funcionalidades

### Catálogo
- Listado de productos traído desde Firestore, con spinner mientras carga y mensaje si hay un error.
- Grilla responsive: 1 columna en celular, 2 en tablet y 3 en pantallas grandes.
- Barra de búsqueda que filtra por nombre en tiempo real.
- Paginador de 6 productos por página. Al buscar vuelve a la página 1. Si no hay resultados se muestra un aviso.
- Detalle de cada producto con selector de cantidad (respeta el stock).
- Favoritos con estrella en cada tarjeta.

### Carrito
- Manejado con Context API (`CarritoContext`).
- Agregar productos (si ya estaba, suma la cantidad), eliminar un producto y vaciar el carrito.
- Total de la compra y contador de productos en el ícono del NavBar.

### Usuarios
- Registro con nombre, email y contraseña, e inicio de sesión con Firebase Authentication (`AuthContext`).
- La sesión se mantiene al recargar la página.
- Mensajes de error en español (email inválido, contraseña incorrecta, email ya registrado, etc.).

### Rutas protegidas
- `/perfil` y `/admin` solo se pueden ver con la sesión iniciada.
- Si no hay sesión, se redirige a `/login` y, después de ingresar, se vuelve a la página que se quería ver.

### Panel de gestión (CRUD en Firestore)
- Tabla con todos los productos.
- Formulario controlado para crear y editar, con validaciones:
  - nombre obligatorio,
  - precio mayor a 0,
  - stock no negativo,
  - imagen obligatoria al crear (al editar es opcional).
- Las imágenes se suben a Imgbb y en Firestore se guarda la URL.
- Eliminar con modal de confirmación.
- Spinners mientras se guarda o elimina, y avisos con toasts.
- Botón para cargar los productos iniciales (`public/data/productos.json`) cuando la base está vacía.

### Rutas

| Ruta | Página | Protegida |
| --- | --- | --- |
| `/` | Inicio | No |
| `/productos` | Catálogo con búsqueda y paginación | No |
| `/producto/:id` | Detalle de un producto | No |
| `/carrito` | Carrito de compras | No |
| `/login` | Iniciar sesión | No |
| `/registro` | Crear cuenta | No |
| `/perfil` | Datos del usuario | Sí |
| `/admin` | Panel de gestión de productos | Sí |
| `*` | Página no encontrada | No |

## Requisitos

- [Node.js](https://nodejs.org/) 20.19 o superior (o 22.12 o superior) y npm.
- Un proyecto de [Firebase](https://console.firebase.google.com/) con Authentication y Firestore.
- Una API key de [Imgbb](https://api.imgbb.com/) (gratuita).

## Instalación y ejecución en local

1. Clonar el repositorio y entrar a la carpeta:

   ```bash
   git clone https://github.com/maxiblancovillar/proyecto-final-react.git
   cd proyecto-final-react
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Configurar Firebase (en la [consola de Firebase](https://console.firebase.google.com/)):
   - Crear un proyecto y registrar una app web para obtener las credenciales.
   - En **Authentication**, habilitar el proveedor **Correo electrónico/contraseña**.
   - Crear una base de datos en **Firestore**.
   - En **Firestore > Reglas**, pegar estas reglas y publicarlas (cualquiera puede leer los productos, solo los usuarios logueados pueden modificarlos):

     ```
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /productos/{id} {
           allow read: if true;
           allow write: if request.auth != null;
         }
       }
     }
     ```

4. Crear el archivo `.env.local` en la raíz del proyecto copiando `.env.example` y completar las claves (ver la sección siguiente).

5. Levantar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   y abrir [http://localhost:5173](http://localhost:5173).

6. Crear una cuenta en `/registro`, entrar a `/admin` y tocar **Cargar productos iniciales** para tener el catálogo de ejemplo en Firestore.

### Otros comandos

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

## Variables de entorno

Van en el archivo `.env.local`, que no se sube al repositorio. En `.env.example` está la lista con los valores vacíos.

| Variable | Descripción |
| --- | --- |
| `VITE_IMGBB_API_KEY` | API key de Imgbb para subir las imágenes |
| `VITE_FIREBASE_API_KEY` | `apiKey` de la configuración de Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

Ejemplo de `.env.local` (con valores inventados):

```
VITE_IMGBB_API_KEY=tu-clave-de-imgbb
VITE_FIREBASE_API_KEY=tu-api-key
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000000
VITE_FIREBASE_APP_ID=1:000000000000:web:abc123
```

## Estructura de carpetas

```
├── public/
│   ├── data/
│   │   ├── nosotros.json        # Datos del equipo (footer)
│   │   └── productos.json       # Productos iniciales para cargar en Firestore
│   ├── images/                  # Imágenes de productos y avatares
│   └── _redirects               # Redirecciones para Netlify
├── src/
│   ├── componentes/             # Un componente por carpeta
│   │   ├── BarraBusqueda/
│   │   ├── CartWidget/
│   │   ├── Directorio/
│   │   ├── Footer/
│   │   ├── FormularioContainer/  # Lógica del formulario de productos
│   │   ├── FormularioProducto/   # Vista del formulario de productos
│   │   ├── Header/
│   │   ├── Item/
│   │   ├── ItemDetail/
│   │   ├── ItemDetailContainer/
│   │   ├── ItemList/
│   │   ├── ItemListContainer/
│   │   ├── Layout/
│   │   ├── ModalConfirmacion/
│   │   ├── NavBar/
│   │   ├── Paginador/
│   │   ├── RutaProtegida/
│   │   ├── TablaProductos/
│   │   └── TarjetaContacto/
│   ├── context/                 # CarritoContext y AuthContext con sus Providers
│   ├── firebase/
│   │   ├── config.js            # Inicialización de Firebase
│   │   ├── errores.js           # Mensajes de error de Authentication en español
│   │   └── productos.js         # Funciones del CRUD en Firestore
│   ├── paginas/                 # Inicio, Carrito, Login, Registro, Perfil, Admin, NoEncontrada
│   ├── servicios/
│   │   └── imgbb.js             # Subida de imágenes a Imgbb
│   ├── App.jsx                  # Rutas
│   ├── main.jsx                 # Providers y punto de entrada
│   └── index.css
├── .env.example
├── index.html
├── vercel.json                  # Redirecciones para Vercel
└── package.json
```

## Deploy

El proyecto está listo para publicarse en Vercel o Netlify (`vercel.json` y `public/_redirects` hacen que las rutas funcionen al recargar la página).

1. Configurar el comando de build `npm run build` y la carpeta de salida `dist`.
2. Cargar las mismas variables de `.env.local` en la configuración de variables de entorno del servicio.
3. En Firebase, agregar el dominio del deploy en **Authentication > Configuración > Dominios autorizados**.

- Deploy: [https://superb-pithivier-0db7b5.netlify.app](https://superb-pithivier-0db7b5.netlify.app)
- Repositorio: [https://github.com/maxiblancovillar/proyecto-final-react](https://github.com/maxiblancovillar/proyecto-final-react)
