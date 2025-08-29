# 📮 Guía de Postman - Sistema de Inscripciones

## 🚀 Importar Colecciones

### 1. Importar la Colección Principal
1. Abre Postman
2. Haz clic en **Import** en la esquina superior izquierda
3. Selecciona el archivo `postman_collection.json`
4. La colección "Sistema de Inscripciones API" aparecerá en tu workspace

### 2. Importar Variables de Entorno (Opcional)
1. En Postman, ve a **Environments**
2. Haz clic en **Import**
3. Selecciona el archivo `postman_environment.json`
4. Activa el entorno "Sistema Inscripciones - Development"

## 📋 Estructura de la Colección

### 🏥 Health Check
- `GET /health` - Verificar estado del servidor
- `GET /` - Información general de la API

### 🎓 Academic Domain (`/api/academic`)
#### Facultades
- `POST /facultades` - Crear facultad
- `GET /facultades` - Obtener todas las facultades
- `GET /facultades/:id` - Obtener facultad por ID
- `PUT /facultades/:id` - Actualizar facultad
- `DELETE /facultades/:id` - Eliminar facultad

#### Carreras
- `POST /carreras` - Crear carrera
- `GET /carreras` - Obtener todas las carreras
- `GET /carreras/:id` - Obtener carrera por ID

#### Materias
- `POST /materias` - Crear materia
- `GET /materias` - Obtener todas las materias
- `GET /materias/:id` - Obtener materia por ID
- `GET /materias/semestre/:semestre` - Obtener materias por semestre

### 👨‍🎓 Students Domain (`/api/students`)
- `POST /` - Crear estudiante
- `GET /` - Obtener todos los estudiantes
- `GET /:id` - Obtener estudiante por ID
- `GET /registro/:registro` - Obtener estudiante por registro
- `PUT /:id` - Actualizar estudiante
- `DELETE /:id` - Eliminar estudiante
- `GET /:id/historial` - Obtener historial académico

### 📝 Enrollment Domain (`/api/enrollment`)
#### Inscripciones
- `POST /inscripciones` - Crear inscripción
- `GET /inscripciones` - Obtener todas las inscripciones
- `GET /inscripciones/periodo/:periodoId` - Obtener inscripciones por período
- `PUT /inscripciones/nota` - Actualizar nota

#### Grupos de Materias
- `POST /grupos` - Crear grupo de materia
- `GET /grupos` - Obtener todos los grupos
- `GET /grupos/periodo/:periodoId` - Obtener grupos por período
- `GET /grupos/:grupoId/estudiantes` - Obtener estudiantes en grupo

### 📅 Scheduling Domain (`/api/scheduling`)
#### Períodos Académicos
- `POST /periodos` - Crear período académico
- `GET /periodos` - Obtener todos los períodos
- `GET /periodos/:id` - Obtener período por ID
- `PUT /periodos/:id` - Actualizar período
- `DELETE /periodos/:id` - Eliminar período

#### Horarios
- `POST /horarios` - Crear horario
- `GET /horarios` - Obtener todos los horarios
- `GET /horarios/grupo/:grupoId` - Obtener horarios por grupo
- `GET /horarios/aula/:aulaId` - Obtener horarios por aula
- `DELETE /horarios/:id` - Eliminar horario
- `GET /disponibilidad/aula` - Verificar disponibilidad de aula

### 🏢 Infrastructure Domain (`/api/infrastructure`)
#### Módulos
- `POST /modulos` - Crear módulo
- `GET /modulos` - Obtener todos los módulos
- `GET /modulos/:id` - Obtener módulo por ID
- `GET /modulos/facultad/:facultadId` - Obtener módulos por facultad
- `PUT /modulos/:id` - Actualizar módulo
- `DELETE /modulos/:id` - Eliminar módulo

#### Aulas
- `POST /aulas` - Crear aula
- `GET /aulas` - Obtener todas las aulas
- `GET /aulas/:id` - Obtener aula por ID
- `GET /aulas/modulo/:moduloId` - Obtener aulas por módulo
- `PUT /aulas/:id` - Actualizar aula
- `DELETE /aulas/:id` - Eliminar aula
- `GET /aulas/disponibles` - Obtener aulas disponibles

## 🔧 Configuración Inicial

### Variables de Entorno
- `baseUrl`: `http://localhost:3000` (URL base del servidor)
- `apiVersion`: `v1` (Versión de la API)
- `contentType`: `application/json` (Tipo de contenido)

## 📝 Ejemplos de Uso

### 1. Flujo Básico de Configuración
```
1. POST /api/academic/facultades (Crear facultad)
2. POST /api/academic/carreras (Crear carrera)
3. POST /api/infrastructure/modulos (Crear módulo)
4. POST /api/infrastructure/aulas (Crear aulas)
5. POST /api/scheduling/periodos (Crear período académico)
```

### 2. Flujo de Inscripción
```
1. POST /api/students (Crear estudiante)
2. POST /api/academic/materias (Crear materias)
3. POST /api/enrollment/grupos (Crear grupos de materias)
4. POST /api/scheduling/horarios (Asignar horarios)
5. POST /api/enrollment/inscripciones (Inscribir estudiante)
```

### 3. Gestión de Notas
```
1. GET /api/enrollment/grupos/:id/estudiantes (Ver estudiantes)
2. PUT /api/enrollment/inscripciones/nota (Actualizar notas)
```

## 🚦 Códigos de Respuesta

- `200` - Operación exitosa
- `201` - Recurso creado exitosamente
- `400` - Error de validación en los datos enviados
- `404` - Recurso no encontrado
- `500` - Error interno del servidor

## 📋 Formato de Respuesta

Todas las respuestas siguen el siguiente formato:

```json
{
  "success": true|false,
  "message": "Descripción del resultado",
  "data": { ... },  // Solo en respuestas exitosas
  "errors": [ ... ] // Solo en errores de validación
}
```

## 🔍 Tips de Uso

1. **Orden de creación**: Sigue el orden jerárquico (Facultad → Carrera → Plan → Materia)
2. **IDs**: Los IDs son auto-incrementales (integers)
3. **Validaciones**: Todos los endpoints validan los datos de entrada
4. **Relaciones**: Verifica que las entidades relacionadas existan antes de crear
5. **Horarios**: Usa formato 24 horas (HH:MM) para horarios
6. **Días**: Usa días en mayúsculas (LUNES, MARTES, etc.)

## 🐛 Troubleshooting

- **Error 404**: Verifica que el servidor esté corriendo en `http://localhost:3000`
- **Error de validación**: Revisa que todos los campos requeridos estén presentes
- **Error de relación**: Asegúrate de que las entidades padre existan (ej: facultad antes de carrera)
