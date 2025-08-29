const StudentsService = require('./students.service');
const CreateEstudianteDto = require('./dto/create-estudiante.dto');
const UpdateEstudianteDto = require('./dto/update-estudiante.dto');

class StudentsController {
  constructor() {
    this.studentsService = new StudentsService();
  }

  async createEstudiante(req, res) {
    try {
      const createEstudianteDto = new CreateEstudianteDto(req.body);
      const errors = createEstudianteDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const estudiante = await this.studentsService.createEstudiante(createEstudianteDto);
      
      res.status(201).json({
        success: true,
        message: 'Estudiante creado exitosamente',
        data: estudiante
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllEstudiantes(req, res) {
    try {
      const estudiantes = await this.studentsService.findAllEstudiantes();
      
      res.status(200).json({
        success: true,
        message: 'Estudiantes obtenidos exitosamente',
        data: estudiantes
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getEstudianteById(req, res) {
    try {
      const { id } = req.params;
      const estudiante = await this.studentsService.findEstudianteById(id);
      
      res.status(200).json({
        success: true,
        message: 'Estudiante obtenido exitosamente',
        data: estudiante
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async getEstudianteByRegistro(req, res) {
    try {
      const { registro } = req.params;
      const estudiante = await this.studentsService.findEstudianteByRegistro(registro);
      
      res.status(200).json({
        success: true,
        message: 'Estudiante obtenido exitosamente',
        data: estudiante
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateEstudiante(req, res) {
    try {
      const { id } = req.params;
      const updateEstudianteDto = new UpdateEstudianteDto(req.body);
      const errors = updateEstudianteDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const estudiante = await this.studentsService.updateEstudiante(id, updateEstudianteDto);
      
      res.status(200).json({
        success: true,
        message: 'Estudiante actualizado exitosamente',
        data: estudiante
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deleteEstudiante(req, res) {
    try {
      const { id } = req.params;
      await this.studentsService.deleteEstudiante(id);
      
      res.status(200).json({
        success: true,
        message: 'Estudiante eliminado exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getHistorialAcademico(req, res) {
    try {
      const { id } = req.params;
      const historial = await this.studentsService.getEstudianteHistorialAcademico(id);
      
      res.status(200).json({
        success: true,
        message: 'Historial académico obtenido exitosamente',
        data: historial
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = StudentsController;
