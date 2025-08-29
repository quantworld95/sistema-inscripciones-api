const express = require('express');
const SchedulingController = require('./scheduling.controller');
const SchedulingService = require('./scheduling.service');

const router = express.Router();
const schedulingController = new SchedulingController();

// === RUTAS DE PERÍODOS ACADÉMICOS ===
router.post('/periodos', (req, res) => schedulingController.createPeriodoAcademico(req, res));
router.get('/periodos', (req, res) => schedulingController.getAllPeriodosAcademicos(req, res));
router.get('/periodos/:id', (req, res) => schedulingController.getPeriodoAcademicoById(req, res));
router.put('/periodos/:id', (req, res) => schedulingController.updatePeriodoAcademico(req, res));
router.delete('/periodos/:id', (req, res) => schedulingController.deletePeriodoAcademico(req, res));

// === RUTAS DE HORARIOS ===
router.post('/horarios', (req, res) => schedulingController.createHorario(req, res));
router.get('/horarios', (req, res) => schedulingController.getAllHorarios(req, res));
router.get('/horarios/grupo/:grupoId', (req, res) => schedulingController.getHorariosByGrupoMateria(req, res));
router.get('/horarios/aula/:aulaId', (req, res) => schedulingController.getHorariosByAula(req, res));
router.delete('/horarios/:id', (req, res) => schedulingController.deleteHorario(req, res));

// === RUTAS DE UTILIDADES ===
router.get('/disponibilidad/aula', (req, res) => schedulingController.verificarDisponibilidadAula(req, res));

class SchedulingModule {
  constructor() {
    this.routes = router;
    this.service = new SchedulingService();
    this.controller = new SchedulingController();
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

module.exports = SchedulingModule;
