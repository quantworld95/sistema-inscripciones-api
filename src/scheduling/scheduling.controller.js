const SchedulingService = require('./scheduling.service');
const CreatePeriodoAcademicoDto = require('./dto/create-periodo-academico.dto');
const CreateHorarioDto = require('./dto/create-horario.dto');

class SchedulingController {
  constructor() {
    this.schedulingService = new SchedulingService();
  }

  // === PERÍODOS ACADÉMICOS ===
  async createPeriodoAcademico(req, res) {
    try {
      const createPeriodoDto = new CreatePeriodoAcademicoDto(req.body);
      const errors = createPeriodoDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const periodo = await this.schedulingService.createPeriodoAcademico(createPeriodoDto);
      
      res.status(201).json({
        success: true,
        message: 'Período académico creado exitosamente',
        data: periodo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllPeriodosAcademicos(req, res) {
    try {
      const periodos = await this.schedulingService.findAllPeriodosAcademicos();
      
      res.status(200).json({
        success: true,
        message: 'Períodos académicos obtenidos exitosamente',
        data: periodos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getPeriodoAcademicoById(req, res) {
    try {
      const { id } = req.params;
      const periodo = await this.schedulingService.findPeriodoAcademicoById(id);
      
      res.status(200).json({
        success: true,
        message: 'Período académico obtenido exitosamente',
        data: periodo
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async updatePeriodoAcademico(req, res) {
    try {
      const { id } = req.params;
      const periodo = await this.schedulingService.updatePeriodoAcademico(id, req.body);
      
      res.status(200).json({
        success: true,
        message: 'Período académico actualizado exitosamente',
        data: periodo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deletePeriodoAcademico(req, res) {
    try {
      const { id } = req.params;
      await this.schedulingService.deletePeriodoAcademico(id);
      
      res.status(200).json({
        success: true,
        message: 'Período académico eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // === HORARIOS ===
  async createHorario(req, res) {
    try {
      const createHorarioDto = new CreateHorarioDto(req.body);
      const errors = createHorarioDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const horario = await this.schedulingService.createHorario(createHorarioDto);
      
      res.status(201).json({
        success: true,
        message: 'Horario creado exitosamente',
        data: horario
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllHorarios(req, res) {
    try {
      const horarios = await this.schedulingService.findAllHorarios();
      
      res.status(200).json({
        success: true,
        message: 'Horarios obtenidos exitosamente',
        data: horarios
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getHorariosByGrupoMateria(req, res) {
    try {
      const { grupoId } = req.params;
      const horarios = await this.schedulingService.findHorariosByGrupoMateria(grupoId);
      
      res.status(200).json({
        success: true,
        message: 'Horarios del grupo obtenidos exitosamente',
        data: horarios
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getHorariosByAula(req, res) {
    try {
      const { aulaId } = req.params;
      const horarios = await this.schedulingService.findHorariosByAula(aulaId);
      
      res.status(200).json({
        success: true,
        message: 'Horarios del aula obtenidos exitosamente',
        data: horarios
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deleteHorario(req, res) {
    try {
      const { id } = req.params;
      await this.schedulingService.deleteHorario(id);
      
      res.status(200).json({
        success: true,
        message: 'Horario eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async verificarDisponibilidadAula(req, res) {
    try {
      const { aulaId, dia, horaInicio, horaFinal } = req.query;
      
      if (!aulaId || !dia || !horaInicio || !horaFinal) {
        return res.status(400).json({
          success: false,
          message: 'Parámetros requeridos: aulaId, dia, horaInicio, horaFinal'
        });
      }

      const conflicto = await this.schedulingService.verificarDisponibilidadAula(
        parseInt(aulaId),
        dia.toUpperCase(),
        horaInicio,
        horaFinal
      );
      
      res.status(200).json({
        success: true,
        message: 'Verificación de disponibilidad completada',
        data: {
          disponible: !conflicto,
          conflicto: conflicto || null
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = SchedulingController;
