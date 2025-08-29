const InfrastructureService = require('./infrastructure.service');
const CreateModuloDto = require('./dto/create-modulo.dto');
const CreateAulaDto = require('./dto/create-aula.dto');

class InfrastructureController {
  constructor() {
    this.infrastructureService = new InfrastructureService();
  }

  // === MÓDULOS ===
  async createModulo(req, res) {
    try {
      const createModuloDto = new CreateModuloDto(req.body);
      const errors = createModuloDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const modulo = await this.infrastructureService.createModulo(createModuloDto);
      
      res.status(201).json({
        success: true,
        message: 'Módulo creado exitosamente',
        data: modulo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllModulos(req, res) {
    try {
      const modulos = await this.infrastructureService.findAllModulos();
      
      res.status(200).json({
        success: true,
        message: 'Módulos obtenidos exitosamente',
        data: modulos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getModuloById(req, res) {
    try {
      const { id } = req.params;
      const modulo = await this.infrastructureService.findModuloById(id);
      
      res.status(200).json({
        success: true,
        message: 'Módulo obtenido exitosamente',
        data: modulo
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async getModulosByFacultad(req, res) {
    try {
      const { facultadId } = req.params;
      const modulos = await this.infrastructureService.findModulosByFacultad(facultadId);
      
      res.status(200).json({
        success: true,
        message: 'Módulos por facultad obtenidos exitosamente',
        data: modulos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateModulo(req, res) {
    try {
      const { id } = req.params;
      const modulo = await this.infrastructureService.updateModulo(id, req.body);
      
      res.status(200).json({
        success: true,
        message: 'Módulo actualizado exitosamente',
        data: modulo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deleteModulo(req, res) {
    try {
      const { id } = req.params;
      await this.infrastructureService.deleteModulo(id);
      
      res.status(200).json({
        success: true,
        message: 'Módulo eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // === AULAS ===
  async createAula(req, res) {
    try {
      const createAulaDto = new CreateAulaDto(req.body);
      const errors = createAulaDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const aula = await this.infrastructureService.createAula(createAulaDto);
      
      res.status(201).json({
        success: true,
        message: 'Aula creada exitosamente',
        data: aula
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllAulas(req, res) {
    try {
      const aulas = await this.infrastructureService.findAllAulas();
      
      res.status(200).json({
        success: true,
        message: 'Aulas obtenidas exitosamente',
        data: aulas
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAulaById(req, res) {
    try {
      const { id } = req.params;
      const aula = await this.infrastructureService.findAulaById(id);
      
      res.status(200).json({
        success: true,
        message: 'Aula obtenida exitosamente',
        data: aula
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAulasByModulo(req, res) {
    try {
      const { moduloId } = req.params;
      const aulas = await this.infrastructureService.findAulasByModulo(moduloId);
      
      res.status(200).json({
        success: true,
        message: 'Aulas por módulo obtenidas exitosamente',
        data: aulas
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateAula(req, res) {
    try {
      const { id } = req.params;
      const aula = await this.infrastructureService.updateAula(id, req.body);
      
      res.status(200).json({
        success: true,
        message: 'Aula actualizada exitosamente',
        data: aula
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deleteAula(req, res) {
    try {
      const { id } = req.params;
      await this.infrastructureService.deleteAula(id);
      
      res.status(200).json({
        success: true,
        message: 'Aula eliminada exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAulasDisponibles(req, res) {
    try {
      const { dia, horaInicio, horaFinal } = req.query;
      
      if (!dia || !horaInicio || !horaFinal) {
        return res.status(400).json({
          success: false,
          message: 'Parámetros requeridos: dia, horaInicio, horaFinal'
        });
      }

      const aulas = await this.infrastructureService.getAulasDisponibles(dia, horaInicio, horaFinal);
      
      res.status(200).json({
        success: true,
        message: 'Aulas disponibles obtenidas exitosamente',
        data: aulas
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = InfrastructureController;
