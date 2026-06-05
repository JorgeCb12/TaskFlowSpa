# 🚀 TaskFlow SPA

TaskFlow SPA es una aplicación de gestión de tareas desarrollada con **JavaScript Vanilla**, diseñada bajo principios de arquitectura modular y separación de responsabilidades. El proyecto implementa autenticación, autorización basada en roles, persistencia de sesión y operaciones CRUD completas, demostrando cómo construir una Single Page Application moderna sin depender de frameworks como React, Angular o Vue.

---

## 📋 Descripción

La aplicación permite a los usuarios administrar sus tareas de manera eficiente mediante una interfaz dinámica basada en rutas del lado del cliente.

El sistema incorpora:

- Autenticación de usuarios.
- Control de acceso basado en roles (RBAC).
- Gestión completa de tareas (CRUD).
- Persistencia de sesión.
- Dashboard con métricas dinámicas.
- Gestión de perfil de usuario.
- Administración global para usuarios con rol ADMIN.

---

## 🏛️ Arquitectura

El proyecto sigue una arquitectura desacoplada basada en capas:

### Router (Client-Side Routing)

- Navegación mediante History API.
- Renderizado dinámico de vistas.
- Protección de rutas mediante Guards.

### Services Layer

- Comunicación con la API REST mediante Fetch API.
- Operaciones CRUD utilizando métodos HTTP estándar.
- Abstracción de la lógica de acceso a datos.

### Security Layer

- Persistencia de sesión mediante localStorage.
- Protección de rutas privadas.
- Validación de permisos por rol.

### UI Layer

- Componentes reutilizables.
- Vistas independientes por módulo.
- Actualización dinámica de la interfaz sin recargar la página.

---

## ✨ Funcionalidades

### 🔒 Autenticación y Autorización

- Inicio de sesión.
- Registro de usuarios.
- Persistencia de sesión.
- Control de acceso basado en roles.
- Protección de rutas privadas.

### 📋 Gestión de Tareas

- Crear tareas.
- Editar tareas.
- Eliminar tareas.
- Marcar tareas como completadas.
- Filtrar tareas por usuario.

### 👤 Gestión de Perfil

- Actualización de información personal.
- Sincronización inmediata de datos en la interfaz.
- Eliminación de cuenta.

### 📊 Dashboard

- Total de tareas.
- Tareas completadas.
- Tareas pendientes.
- Visualización de productividad.

### 👨‍💼 Panel Administrativo

- Visualización global de usuarios.
- Acceso a todas las tareas registradas.
- Asociación de tareas con sus propietarios.

---

## 🛠️ Stack Tecnológico

| Tecnología      | Descripción                          |
| --------------- | ------------------------------------ |
| JavaScript ES6+ | Lógica de aplicación                 |
| HTML5           | Estructura de interfaz               |
| Tailwind CSS    | Diseño y estilos                     |
| Vite            | Entorno de desarrollo y construcción |
| JSON Server     | API REST simulada                    |

---

## 📁 Estructura del Proyecto

```text
TASKFLOWFRONTEND/
├── public/              # Recursos estáticos (imágenes, favicons)
├── src/
│   ├── components/      # Componentes UI reutilizables
│   ├── router/          # Router SPA y definición de rutas
│   ├── services/        # Comunicación con API y persistencia
│   ├── styles/          # Estilos globales y Tailwind
│   ├── views/
│   │   ├── auth/        # Login y Registro
│   │   ├── tasks/       # CRUD de tareas
│   │   └── users/       # Dashboard, Perfil y Admin
│   └── main.js          # Punto de entrada
├── index.html           # Plantilla principal
├── db.json              # Base de datos simulada
└── vite.config.ts       # Configuración de Vite
```

---

## 🔑 Usuarios de Prueba

Estas credenciales están destinadas únicamente para demostración y pruebas locales.

| Usuario        | Correo                                                    | Contraseña | Rol   |
| -------------- | --------------------------------------------------------- | ---------- | ----- |
| Jorge Corrales | [jorgecorrales@gmail.com](mailto:jorgecorrales@gmail.com) | jorge123   | USER  |
| Juan Carlos    | [juank@gmail.com](mailto:juank@gmail.com)                 | juan123    | ADMIN |
| Elian Torres   | [elian@gmail.com](mailto:elian@gmail.com)                 | elian123   | USER  |

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Iniciar JSON Server

```bash
json-server --watch db.json --port 3000
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

### 5. Abrir en el navegador

```text
http://localhost:5173
```

---

## 📌 Características Técnicas

- Single Page Application (SPA).
- Routing basado en History API.
- Arquitectura modular.
- Separación de responsabilidades.
- Consumo de API REST.
- Protección de rutas.
- Persistencia de sesión.
- Control de acceso por roles.
- Componentes reutilizables.
- Renderizado dinámico sin frameworks.

---

## 🎯 Objetivos del Proyecto

Este proyecto fue desarrollado con el propósito de demostrar:

- Dominio de JavaScript Vanilla.
- Implementación de arquitecturas SPA modernas.
- Gestión de estado sin frameworks externos.
- Consumo de APIs REST.
- Aplicación de buenas prácticas de desarrollo frontend.
- Diseño modular y escalable.

---

## 👨‍💻 Autor

Desarrollado por **Jorge Corrales**.

Proyecto creado como ejercicio práctico para demostrar habilidades de desarrollo frontend, arquitectura SPA y gestión de aplicaciones web modernas.
