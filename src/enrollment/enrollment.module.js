const express = require('express');
const EnrollmentController = require('./enrollment.controller');
const EnrollmentService = require('./enrollment.service');

const router = express.Router();
const enrollmentController = new EnrollmentController();

// === RUTAS DE INSCRIPCIONES ===
router.post('/inscripciones', (req, res) => enrollmentController.createInscripcion(req, res));
router.get('/inscripciones', (req, res) => enrollmentController.getAllInscripciones(req, res));
router.get('/inscripciones/periodo/:periodoId', (req, res) => enrollmentController.getInscripcionesByPeriodo(req, res));
router.put('/inscripciones/nota', (req, res) => enrollmentController.updateNota(req, res));

// === RUTAS DE GRUPOS DE MATERIAS ===
router.post('/grupos', (req, res) => enrollmentController.createGrupoMateria(req, res));
router.get('/grupos', (req, res) => enrollmentController.getAllGruposMaterias(req, res));
router.get('/grupos/periodo/:periodoId', (req, res) => enrollmentController.getGruposMateriasByPeriodo(req, res));
router.get('/grupos/:grupoId/estudiantes', (req, res) => enrollmentController.getEstudiantesEnGrupo(req, res));

class EnrollmentModule {
  constructor() {
    this.routes = router;
    this.service = new EnrollmentService();
    this.controller = new EnrollmentController();
  }

  getRoutes() {
    return this.routes;
  }

  getService() {
    return this.service;
  }

  getController() {
    return this.controller;
  }
}

module.exports = EnrollmentModule;
