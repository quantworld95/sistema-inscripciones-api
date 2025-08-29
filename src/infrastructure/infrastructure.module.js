const express = require('express');
const InfrastructureController = require('./infrastructure.controller');
const InfrastructureService = require('./infrastructure.service');

const router = express.Router();
const infrastructureController = new InfrastructureController();

// === RUTAS DE MÓDULOS ===
router.post('/modulos', (req, res) => infrastructureController.createModulo(req, res));
router.get('/modulos', (req, res) => infrastructureController.getAllModulos(req, res));
router.get('/modulos/facultad/:facultadId', (req, res) => infrastructureController.getModulosByFacultad(req, res));
router.get('/modulos/:id', (req, res) => infrastructureController.getModuloById(req, res));
router.put('/modulos/:id', (req, res) => infrastructureController.updateModulo(req, res));
router.delete('/modulos/:id', (req, res) => infrastructureController.deleteModulo(req, res));

// === RUTAS DE AULAS ===
router.post('/aulas', (req, res) => infrastructureController.createAula(req, res));
router.get('/aulas', (req, res) => infrastructureController.getAllAulas(req, res));
router.get('/aulas/disponibles', (req, res) => infrastructureController.getAulasDisponibles(req, res));
router.get('/aulas/modulo/:moduloId', (req, res) => infrastructureController.getAulasByModulo(req, res));
router.get('/aulas/:id', (req, res) => infrastructureController.getAulaById(req, res));
router.put('/aulas/:id', (req, res) => infrastructureController.updateAula(req, res));
router.delete('/aulas/:id', (req, res) => infrastructureController.deleteAula(req, res));

class InfrastructureModule {
  constructor() {
    this.routes = router;
    this.service = new InfrastructureService();
    this.controller = new InfrastructureController();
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

module.exports = InfrastructureModule;
