const express = require('express');
const { PrismaClient } = require('@prisma/client');

// Solo importamos el módulo Academic para probar
const AcademicModule = require('./academic/academic.module');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware básico
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Instanciar solo el módulo académico
const academicModule = new AcademicModule();

// Configurar solo las rutas académicas
app.use('/api/academic', academicModule.getRoutes());

// Rutas básicas
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API de Sistema de Inscripciones - Test Academic Module',
    version: '1.0.0',
    endpoints: {
      academic: '/api/academic',
      health: '/health'
    }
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
  console.log(`🎓 Academic API: http://localhost:${PORT}/api/academic`);
});
