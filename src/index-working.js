const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware básico
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Solo importamos academic que sabemos que funciona
try {
  const AcademicModule = require('./academic/academic.module');
  const academicModule = new AcademicModule();
  app.use('/api/academic', academicModule.getRoutes());
  console.log('✅ Academic module loaded successfully');
} catch (error) {
  console.log('❌ Error loading Academic module:', error.message);
}

// Intentamos cargar Students
try {
  const StudentsModule = require('./students/students.module');
  const studentsModule = new StudentsModule();
  app.use('/api/students', studentsModule.getRoutes());
  console.log('✅ Students module loaded successfully');
} catch (error) {
  console.log('❌ Error loading Students module:', error.message);
}

// Intentamos cargar Enrollment
try {
  const EnrollmentModule = require('./enrollment/enrollment.module');
  const enrollmentModule = new EnrollmentModule();
  app.use('/api/enrollment', enrollmentModule.getRoutes());
  console.log('✅ Enrollment module loaded successfully');
} catch (error) {
  console.log('❌ Error loading Enrollment module:', error.message);
}

// Intentamos cargar Scheduling
try {
  const SchedulingModule = require('./scheduling/scheduling.module');
  const schedulingModule = new SchedulingModule();
  app.use('/api/scheduling', schedulingModule.getRoutes());
  console.log('✅ Scheduling module loaded successfully');
} catch (error) {
  console.log('❌ Error loading Scheduling module:', error.message);
}

// Intentamos cargar Infrastructure
try {
  const InfrastructureModule = require('./infrastructure/infrastructure.module');
  const infrastructureModule = new InfrastructureModule();
  app.use('/api/infrastructure', infrastructureModule.getRoutes());
  console.log('✅ Infrastructure module loaded successfully');
} catch (error) {
  console.log('❌ Error loading Infrastructure module:', error.message);
}

// Rutas básicas
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API de Sistema de Inscripciones',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Servidor funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
  console.log(`📚 Documentación API: http://localhost:${PORT}/`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});
