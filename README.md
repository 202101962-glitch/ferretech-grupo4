# FerreTech - Sistema de Gestión de Inventarios

**Grupo 4 | Programación de Componentes Web | UMH Virtual**

## Descripción
Sistema web para gestión de inventarios y compras de una ferretería, desarrollado con Node.js, Express, PostgreSQL y Angular.

## Tecnologías utilizadas
- **Backend:** Node.js + Express + JWT + bcrypt
- **Base de datos:** PostgreSQL 18
- **Frontend:** Angular 21 + Bootstrap 5

## Requisitos previos
- Node.js v18+
- PostgreSQL 18
- Angular CLI

## Instalación

### 1. Base de datos
- Abrir pgAdmin 4
- Crear base de datos `ferreteria_db`
- Ejecutar el script `ferreteria_db.sql`

### 2. Backend
```bash
cd ferreteria-backend
npm install
node server.js
```

### 3. Frontend
```bash
cd ferreteria-frontend
npm install
ng serve
```

## Acceso al sistema
- **URL:** http://localhost:4200
- **Usuario:** admin@ferretech.hn
- **Contraseña:** admin123

## Endpoints API

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/auth/login | Iniciar sesión |
| GET | /api/productos | Listar productos |
| POST | /api/productos | Crear producto |
| PUT | /api/productos/:id | Actualizar producto |
| DELETE | /api/productos/:id | Eliminar producto |
| GET | /api/proveedores | Listar proveedores |
| POST | /api/proveedores | Crear proveedor |
| PUT | /api/proveedores/:id | Actualizar proveedor |
| DELETE | /api/proveedores/:id | Eliminar proveedor |
| GET | /api/ordenes | Listar órdenes |
| POST | /api/ordenes | Crear orden |
| PATCH | /api/ordenes/:id/estado | Cambiar estado |
| GET | /api/categorias | Listar categorías |

## Funcionalidades
- Login con autenticación JWT
- Dashboard con estadísticas en tiempo real
- CRUD de Productos con alerta de stock bajo
- CRUD de Proveedores
- Gestión de Órdenes de Compra
- Control de categorías

## Integrantes - Grupo 4
- Kerwin Geovani Méndez Maldonado
- Willians Gerardo Ayestas Alvarado
