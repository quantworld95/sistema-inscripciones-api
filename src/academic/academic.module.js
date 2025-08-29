const academicRoutes = require('./academic.routes');
const AcademicService = require('./academic.service');
const AcademicController = require('./academic.controller');

class AcademicModule {
  constructor() {
    this.routes = academicRoutes;
    this.service = new AcademicService();
    this.controller = new AcademicController();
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

module.exports = AcademicModule;
