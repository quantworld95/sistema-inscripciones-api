const AcademicService = require('./academic.service');
const CreateFacultadDto = require('./dto/create-facultad.dto');
const UpdateFacultadDto = require('./dto/update-facultad.dto');
const CreateCarreraDto = require('./dto/create-carrera.dto');
const CreateMateriaDto = require('./dto/create-materia.dto');

class AcademicController {
  constructor() {
    this.academicService = new AcademicService();
  }

  // === FACULTADES ===
  async createFacultad(req, res) {
    try {
      const createFacultadDto = new CreateFacultadDto(req.body);
      const errors = createFacultadDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const facultad = await this.academicService.createFacultad(createFacultadDto);
      
      res.status(201).json({
        success: true,
        message: 'Facultad creada exitosamente',
        data: facultad
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllFacultades(req, res) {
    try {
      const facultades = await this.academicService.findAllFacultades();
      
      res.status(200).json({
        success: true,
        message: 'Facultades obtenidas exitosamente',
        data: facultades
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getFacultadById(req, res) {
    try {
      const { id } = req.params;
      const facultad = await this.academicService.findFacultadById(id);
      
      res.status(200).json({
        success: true,
        message: 'Facultad obtenida exitosamente',
        data: facultad
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateFacultad(req, res) {
    try {
      const { id } = req.params;
      const updateFacultadDto = new UpdateFacultadDto(req.body);
      const errors = updateFacultadDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const facultad = await this.academicService.updateFacultad(id, updateFacultadDto);
      
      res.status(200).json({
        success: true,
        message: 'Facultad actualizada exitosamente',
        data: facultad
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deleteFacultad(req, res) {
    try {
      const { id } = req.params;
      await this.academicService.deleteFacultad(id);
      
      res.status(200).json({
        success: true,
        message: 'Facultad eliminada exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // === CARRERAS ===
  async createCarrera(req, res) {
    try {
      const createCarreraDto = new CreateCarreraDto(req.body);
      const errors = createCarreraDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const carrera = await this.academicService.createCarrera(createCarreraDto);
      
      res.status(201).json({
        success: true,
        message: 'Carrera creada exitosamente',
        data: carrera
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllCarreras(req, res) {
    try {
      const carreras = await this.academicService.findAllCarreras();
      
      res.status(200).json({
        success: true,
        message: 'Carreras obtenidas exitosamente',
        data: carreras
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getCarreraById(req, res) {
    try {
      const { id } = req.params;
      const carrera = await this.academicService.findCarreraById(id);
      
      res.status(200).json({
        success: true,
        message: 'Carrera obtenida exitosamente',
        data: carrera
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  // === MATERIAS ===
  async createMateria(req, res) {
    try {
      const createMateriaDto = new CreateMateriaDto(req.body);
      const errors = createMateriaDto.validate();
      
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Errores de validación',
          errors
        });
      }

      const materia = await this.academicService.createMateria(createMateriaDto);
      
      res.status(201).json({
        success: true,
        message: 'Materia creada exitosamente',
        data: materia
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAllMaterias(req, res) {
    try {
      const materias = await this.academicService.findAllMaterias();
      
      res.status(200).json({
        success: true,
        message: 'Materias obtenidas exitosamente',
        data: materias
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getMateriaById(req, res) {
    try {
      const { id } = req.params;
      const materia = await this.academicService.findMateriaById(id);
      
      res.status(200).json({
        success: true,
        message: 'Materia obtenida exitosamente',
        data: materia
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  async getMateriasBySemestre(req, res) {
    try {
      const { semestre } = req.params;
      const materias = await this.academicService.findMateriasBySemestre(semestre);
      
      res.status(200).json({
        success: true,
        message: 'Materias obtenidas exitosamente',
        data: materias
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = AcademicController;
