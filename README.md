README
 · MD
Pagina DND

Aplicación web con stack MERN (MongoDB, Express.js, React.js, Node.js).

Este README documenta cómo correr el proyecto en local y cómo desplegarlo.

1. Estructura del proyecto

Ajusta los nombres de carpetas a los de tu proyecto.

proyecto/
├── backend/        # API con Express + Node.js
│   ├── server.js   # (o index.js / app.js) punto de entrada
│   ├── .env        # variables de entorno (NO subir a Git)
│   └── package.json
└── frontend/       # Aplicación React
    ├── src/
    ├── .env        # variables del frontend (NO subir a Git)
    └── package.json
2. Requisitos previos
Node.js v18 o superior (node -v)
npm (incluido con Node) o yarn
Una base de datos MongoDB: local o en MongoDB Atlas (recomendado para producción)
Git
3. Variables de entorno
Backend (backend/.env)
env
PORT=5000
MONGO_URI=mongodb+srv://USUARIO:PASSWORD@cluster.mongodb.net/nombre_db?retryWrites=true&w=majority
JWT_SECRET=una_clave_secreta_larga
NODE_ENV=development
CLIENT_URL=http://localhost:3000
Frontend (frontend/.env)
env

# Si usas Vite:
# VITE_API_URL=http://localhost:5000

4. Ejecución en local
bash
# 1. Clonar el repositorio
git clone https://github.com/USUARIO/REPOSITORIO.git
cd REPOSITORIO

# 2. Backend
cd backend
npm install
npm run dev        # o: npm start

# 3. Frontend (en otra terminal)
cd frontend
npm install
npm start          # Vite: npm run dev
Frontend: http://localhost:3000 (Vite: http://localhost:5173)
Backend: http://localhost:5000
5. Despliegue en producción

Opción recomendada (gratuita o de bajo costo):

Componente	Servicio sugerido
Base de datos	MongoDB Atlas
Backend	Render, Railway o Fly.io
Frontend	Vercel o Netlify
Paso 1: Base de datos (MongoDB Atlas)
Crea una cuenta y un cluster gratuito (M0) en MongoDB Atlas.
En Database Access, crea un usuario con contraseña.
En Network Access, permite acceso desde 0.0.0.0/0 (o la IP de tu servidor).
En Connect > Drivers, copia la cadena de conexión y úsala como MONGO_URI.
Paso 2: Backend (ejemplo con Render)
Sube el proyecto a GitHub.
En Render: New > Web Service y conecta tu repositorio.
Configura:
Root Directory: backend
Build Command: npm install
Start Command: node server.js (o npm start)
En Environment, agrega las variables del backend (MONGO_URI, JWT_SECRET, CLIENT_URL, NODE_ENV=production, etc.).
Despliega y copia la URL pública (ej. https://mi-api.onrender.com).

Asegúrate de que el servidor use process.env.PORT:

js
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));

Configura CORS para aceptar la URL del frontend desplegado:

js
app.use(cors({ origin: process.env.CLIENT_URL }));
Paso 3: Frontend (ejemplo con Vercel)
En Vercel: Add New > Project y conecta tu repositorio.
Configura:
Root Directory: frontend
Build Command: npm run build
Output Directory: build (Create React App) o dist (Vite)
Agrega la variable de entorno apuntando a tu API desplegada:
REACT_APP_API_URL=https://mi-api.onrender.com
Despliega.
Vuelve al backend y actualiza CLIENT_URL con la URL que te dio Vercel.

Si usas React Router, agrega un archivo vercel.json en frontend/ para evitar errores 404 al recargar:

json
{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }

En Netlify, crea public/_redirects con: /*  /index.html  200

6. Alternativa: un solo servidor (Express sirve el frontend)
Genera el build del frontend: cd frontend && npm run build
En el backend, sirve los archivos estáticos:
js
const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend/build")));
app.get("*", (req, res) =>
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"))
);
Despliega solo el backend (por ejemplo en Render) con un build command como: npm install && npm install --prefix ../frontend && npm run build --prefix ../frontend
7. Problemas comunes
Problema	Posible solución
MongoNetworkError / no conecta a la BD	Revisa MONGO_URI, usuario/contraseña y la whitelist de IPs en Atlas
Error de CORS en el navegador	Verifica que CLIENT_URL coincida exactamente con la URL del frontend (sin / final)
El frontend llama a localhost en producción	Revisa que la variable REACT_APP_API_URL / VITE_API_URL esté configurada y vuelve a desplegar
Pantalla en blanco o 404 al recargar	Agrega la regla de rewrites/redirects (ver Paso 3)
La API tarda en responder la primera vez	Los planes gratuitos de Render "duermen" el servicio tras inactividad
Variables de entorno undefined	Instala/configura dotenv (require("dotenv").config()) y verifica los nombres
8. Scripts disponibles

Completa con los de tu package.json.

#Yo use CPanel para correrlo, aunque Versel puede correrlo sin ningún problema

Comando	Descripción
npm start	Inicia la aplicación
npm run dev	Inicia en modo desarrollo
npm run build	Genera el build de producción (frontend)

9. Autor

Divm-02 — GitHub
