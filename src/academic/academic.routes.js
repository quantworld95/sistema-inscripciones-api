const express = require('express');
const AcademicController = require('./academic.controller');

const router = express.Router();
const academicController = new AcademicController();

// === RUTAS DE FACULTADES ===
router.post('/facultades', (req, res) => academicController.createFacultad(req, res));
router.get('/facultades', (req, res) => academicController.getAllFacultades(req, res));
router.get('/facultades/:id', (req, res) => academicController.getFacultadById(req, res));
router.put('/facultades/:id', (req, res) => academicController.updateFacultad(req, res));
router.delete('/facultades/:id', (req, res) => academicController.deleteFacultad(req, res));

// === RUTAS DE CARRERAS ===
router.post('/carreras', (req, res) => academicController.createCarrera(req, res));
router.get('/carreras', (req, res) => academicController.getAllCarreras(req, res));
router.get('/carreras/:id', (req, res) => academicController.getCarreraById(req, res));

// === RUTAS DE MATERIAS ===
router.post('/materias', (req, res) => academicController.createMateria(req, res));
router.get('/materias', (req, res) => academicController.getAllMaterias(req, res));
router.get('/materias/semestre/:semestre', (req, res) => academicController.getMateriasBySemestre(req, res));
router.get('/materias/:id', (req, res) => academicController.getMateriaById(req, res));

module.exports = router;
