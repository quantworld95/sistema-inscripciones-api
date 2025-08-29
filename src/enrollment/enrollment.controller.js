const EnrollmentService = require('./enrollment.service');
const CreateInscripcionDto = require('./dto/create-inscripcion.dto');
const CreateGrupoMateriaDto = require('./dto/create-grupo-materia.dto');
const UpdateInscripcionNotaDto = require('./dto/update-inscripcion-nota.dto');

class EnrollmentController {
  constructor() {
    this.enrollmentService = new EnrollmentService();
  }

  // === INSCRIPCIONES ===
  async createInscripcion(req, res) {
    try {
      const createInscripcionDto = new CreateInscripcionDto(req.body);
      const errors = createInscripcionDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const inscripcion = await this.enrollmentService.createInscripcion(createInscripcionDto);
      
      res.status(201).json({
        success: true,
        message: 'Inscripción creada exitosamente',
        data: inscripcion
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllInscripciones(req, res) {
    try {
      const inscripciones = await this.enrollmentService.findAllInscripciones();
      
      res.status(200).json({
        success: true,
        message: 'Inscripciones obtenidas exitosamente',
        data: inscripciones
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getInscripcionesByPeriodo(req, res) {
    try {
      const { periodoId } = req.params;
      const inscripciones = await this.enrollmentService.findInscripcionesByPeriodo(periodoId);
      
      res.status(200).json({
        success: true,
        message: 'Inscripciones por período obtenidas exitosamente',
        data: inscripciones
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateNota(req, res) {
    try {
      const updateNotaDto = new UpdateInscripcionNotaDto(req.body);
      const errors = updateNotaDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const detalle = await this.enrollmentService.updateNota(updateNotaDto);
      
      res.status(200).json({
        success: true,
        message: 'Nota actualizada exitosamente',
        data: detalle
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // === GRUPOS DE MATERIAS ===
  async createGrupoMateria(req, res) {
    try {
      const createGrupoMateriaDto = new CreateGrupoMateriaDto(req.body);
      const errors = createGrupoMateriaDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const grupo = await this.enrollmentService.createGrupoMateria(createGrupoMateriaDto);
      
      res.status(201).json({
        success: true,
        message: 'Grupo de materia creado exitosamente',
        data: grupo
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllGruposMaterias(req, res) {
    try {
      const grupos = await this.enrollmentService.findAllGruposMaterias();
      
      res.status(200).json({
        success: true,
        message: 'Grupos de materias obtenidos exitosamente',
        data: grupos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getGruposMateriasByPeriodo(req, res) {
    try {
      const { periodoId } = req.params;
      const grupos = await this.enrollmentService.findGruposMateriasByPeriodo(periodoId);
      
      res.status(200).json({
        success: true,
        message: 'Grupos por período obtenidos exitosamente',
        data: grupos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getEstudiantesEnGrupo(req, res) {
    try {
      const { grupoId } = req.params;
      const grupo = await this.enrollmentService.getEstudiantesEnGrupo(grupoId);
      
      res.status(200).json({
        success: true,
        message: 'Estudiantes del grupo obtenidos exitosamente',
        data: grupo
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = EnrollmentController;
