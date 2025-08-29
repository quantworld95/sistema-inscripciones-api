# 📚 Sistema de Inscripciones API

API REST para sistema de inscripciones universitarias desarrollada con **Node.js**, **Express** y **Prisma ORM**.

## 🏗️ Arquitectura

El proyecto sigue una **arquitectura modular por dominios**:

- **Academic** - Gestión académica (Facultades, Carreras, Materias)
- **Students** - Gestión de estudiantes
- **Enrollment** - Inscripciones y grupos de materias
- **Scheduling** - Horarios y períodos académicos
- **Infrastructure** - Infraestructura física (Módulos, Aulas)

## 🚀 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **Prisma ORM** - ORM para base de datos
- **PostgreSQL** - Base de datos relacional
- **JavaScript** - Lenguaje de programación

## 📁 Estructura del Proyecto

```
src/
├── academic/
│   ├── dto/
│   ├── academic.controller.js
│   ├── academic.service.js
│   ├── academic.routes.js
│   └── academic.module.js
├── students/
├── enrollment/
├── scheduling/
├── infrastructure/
└── index.js
```

## ⚙️ Instalación

1. **Clonar el repositorio:**
```bash
git clone https://github.com/tu-usuario/sistema-inscripciones-api.git
cd sistema-inscripciones-api
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar base de datos:**
```bash
# Crear archivo .env con tu configuración
DATABASE_URL="postgresql://usuario:password@localhost:5432/inscripcion"
```

4. **Ejecutar migraciones:**
```bash
npx prisma migrate dev
```

5. **Poblar base de datos (opcional):**
```bash
npm run prisma:seed
```

6. **Iniciar servidor:**
```bash
npm start
# o para desarrollo:
npm run dev
```

## 📊 Base de Datos

El proyecto utiliza **PostgreSQL** con las siguientes entidades principales:

- Facultad
- Carrera  
- PlanEstudio
- Materia
- Estudiante
- Inscripcion
- GrupoMateria
- Horario
- PeriodoAcademico
- Modulo
- Aula

## 🔗 Endpoints Principales

### Academic Domain (`/api/academic`)
- `GET/POST /facultades` - Gestión de facultades
- `GET/POST /carreras` - Gestión de carreras
- `GET/POST /materias` - Gestión de materias

### Students Domain (`/api/students`)
- `GET/POST /` - Gestión de estudiantes
- `GET /:id/historial` - Historial académico

### Enrollment Domain (`/api/enrollment`)
- `GET/POST /inscripciones` - Gestión de inscripciones
- `GET/POST /grupos` - Gestión de grupos

### Scheduling Domain (`/api/scheduling`)
- `GET/POST /periodos` - Períodos académicos
- `GET/POST /horarios` - Gestión de horarios

### Infrastructure Domain (`/api/infrastructure`)
- `GET/POST /modulos` - Gestión de módulos
- `GET/POST /aulas` - Gestión de aulas

## 📮 Postman

El proyecto incluye una colección completa de Postman:

1. Importa `postman_collection.json` en Postman
2. Importa `postman_environment.json` (opcional)
3. Configura `baseUrl` como `http://localhost:3000`

## 🛠️ Scripts Disponibles

```bash
npm start          # Iniciar servidor
npm run dev        # Modo desarrollo con nodemon
npm run prisma:seed # Poblar base de datos
npx prisma studio   # Abrir Prisma Studio
```

## 📝 Formato de Respuesta

Todas las respuestas siguen el formato:

```json
{
  "success": true|false,
  "message": "Descripción del resultado",
  "data": { ... },      // Solo en respuestas exitosas
  "errors": [ ... ]     // Solo en errores de validación
}
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👨‍💻 Autor

Desarrollado con ❤️ para gestión universitaria.
