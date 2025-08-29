const express = require('express');
const StudentsController = require('./students.controller');
const StudentsService = require('./students.service');

const router = express.Router();
const studentsController = new StudentsController();

// === RUTAS DE ESTUDIANTES ===
router.post('/', (req, res) => studentsController.createEstudiante(req, res));
router.get('/', (req, res) => studentsController.getAllEstudiantes(req, res));
router.get('/registro/:registro', (req, res) => studentsController.getEstudianteByRegistro(req, res));
router.get('/:id/historial', (req, res) => studentsController.getHistorialAcademico(req, res));
router.get('/:id', (req, res) => studentsController.getEstudianteById(req, res));
router.put('/:id', (req, res) => studentsController.updateEstudiante(req, res));
router.delete('/:id', (req, res) => studentsController.deleteEstudiante(req, res));

class StudentsModule {
  constructor() {
    this.routes = router;
    this.service = new StudentsService();
    this.controller = new StudentsController();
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

module.exports = StudentsModule;
