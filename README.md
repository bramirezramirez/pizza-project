<h1 align="center">🍕 Proyecto de la asignatura de PGL 3º DAM — Aplicación full stack básica con Ionic + Express + Sequelize + MySQL 🍕</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Ionic-7-blue?logo=ionic" />
  <img src="https://img.shields.io/badge/Angular-Typescript-red?logo=angular" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express" />
  <img src="https://img.shields.io/badge/Sequelize-ORM-lightblue?logo=sequelize" />
  <img src="https://img.shields.io/badge/MySQL-Database-orange?logo=mysql" />
</p>

---

## 🧩 Descripción del proyecto
Aplicación desarrollada para la **Asignatura de PGL de 3º de DAM** que permite gestionar un listado de pizzas con operaciones CRUD completas (Crear, Leer, Actualizar y Eliminar).  
Está construida con **Ionic + Angular** en el frontend y **Node.js + Express + Sequelize + MySQL** en el backend.

Además, implementa **autenticación de usuarios con JWT**:
- Registro y login de usuarios.
- Token persistente en localStorage.
- Rutas protegidas accesibles solo si se está logueado.
- HomePage muestra el usuario actual logueado.
- Logout que limpia el token y devuelve al login.

---

## 🚀 Tecnologías utilizadas

| Tipo        | Tecnología |
|--------------|-------------|
| **Frontend** | Ionic 7 + Angular |
| **Backend**  | Node.js + Express + Sequelize |
| **Base de datos** | MySQL |
| **Otros** | CORS, HttpClient (Angular), FormsModule, bcrypt, JWT |

---

## ⚙️ Instalación y ejecución

### bash

1️⃣ Clonar el repositorio
```
git clone https://github.com/bramirezramirez/pizza-project
cd pizza-project
```

2️⃣ Backend
bash
Copiar código
cd backend
npm install
node server.js
El servidor se ejecutará en: http://localhost:8080

3️⃣ Frontend
bash
Copiar código
cd frontend
npm install
ionic serve
La aplicación abrirá automáticamente el navegador en: http://localhost:8100

🧠 Funcionalidades principales
✅ Listar pizzas (GET) — Muestra todas las pizzas almacenadas en la base de datos.
✅ Agregar pizza (POST) — Formulario para añadir nuevas pizzas (name, size, price).
✅ Editar pizza (PUT) — Modal con formulario editable para actualizar pizzas existentes.
✅ Eliminar pizza (DELETE) — Botón con confirmación antes de eliminar la pizza seleccionada.
✅ Autenticación con JWT
✅ Registro de usuario
✅ Login con token persistente
✅ Mostrar usuario logueado en HomePage
✅ Rutas protegidas en backend (Bearer token)
✅ Logout que limpia token y redirige a login

🗂️ Estructura del proyecto
bash
Copiar código
PIZZA-PROJECT/
├─ backend/
│  ├─ server.js          # Servidor Express con CRUD completo
│  ├─ db.config.js       # Configuración de MySQL (no incluido en el repo)
|  ├─ models/
|  ├─ controllers/
|  ├─ routes/
|  ├─ middleware/
│  └─ node_modules/
├─ frontend/
│  ├─ src/app/
│  │   ├─ home/
│  │   │   ├─ home.page.ts
│  │   │   ├─ home.page.html
│  │   │   └─ home.page.scss
│  │   ├─ login/
|  |   ├─ register/
|  |   ├─ protected/
|  |   ├─ services/
|  |   └─ pizza.service.ts
│  └─ node_modules/
└─ README.md

🎨 Interfaz de usuario (UI/UX)
🍕 Lista de pizzas en tarjetas (ion-card)

✨ Formulario de creación con campos flotantes (ion-item, ion-input)

🔄 Modal de edición con confirmación

🗑️ Botones claros para eliminar y ✏️ editar

📱 Diseño responsivo y limpio

🔐 Login y logout funcionales con JWT

🧪 Colección Postman
Colección de pruebas para verificar el funcionamiento de los endpoints:
👉 Colección Postman https://documenter.getpostman.com/view/48544010/2sB3QMK8wE

📝 Notas importantes
⚠️ No se ha subido el archivo db.config.js al repositorio por seguridad.
Deberás crear tu propia versión local con los datos de conexión a MySQL:

javascript
Copiar código
// backend/db.config.js
module.exports = {
  HOST: "localhost",
  USER: "root",
  PASSWORD: "contraseña",
  DB: "pizzas_db",
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};


🚀 Proyecto realizado por <b>Bentejui Ramirez Ramirez</b> — 3º CFGS DAM IES El Rincón 💻