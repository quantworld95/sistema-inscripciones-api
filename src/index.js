const express = require('express');

// Importar módulos de dominio
const AcademicModule = require('./academic/academic.module');
const StudentsModule = require('./students/students.module');
const EnrollmentModule = require('./enrollment/enrollment.module');
const SchedulingModule = require('./scheduling/scheduling.module');
const InfrastructureModule = require('./infrastructure/infrastructure.module');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware básico
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Instanciar módulos
const academicModule = new AcademicModule();
const studentsModule = new StudentsModule();
const enrollmentModule = new EnrollmentModule();
const schedulingModule = new SchedulingModule();
const infrastructureModule = new InfrastructureModule();

// Configurar rutas por dominio
app.use('/api/academic', academicModule.getRoutes());
app.use('/api/students', studentsModule.getRoutes());
app.use('/api/enrollment', enrollmentModule.getRoutes());
app.use('/api/scheduling', schedulingModule.getRoutes());
app.use('/api/infrastructure', infrastructureModule.getRoutes());

// Ruta de salud del servidor
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Servidor funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Ruta principal
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API de Sistema de Inscripciones',
    version: '1.0.0',
    endpoints: {
      academic: '/api/academic',
      students: '/api/students',
      enrollment: '/api/enrollment',
      scheduling: '/api/scheduling',
      infrastructure: '/api/infrastructure',
      health: '/health'
    }
  });
});

// Manejo de errores 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    path: req.originalUrl
  });
});

// Manejo global de errores
app.use((error, req, res, next) => {
  console.error('Error global:', error);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
  console.log(`📚 Documentación API: http://localhost:${PORT}/`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});
