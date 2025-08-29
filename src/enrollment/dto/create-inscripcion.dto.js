class CreateInscripcionDto {
  constructor(data) {
    this.estudianteId = data.estudianteId;
    this.periodoId = data.periodoId;
    this.grupoMateriaIds = data.grupoMateriaIds || []; // Array de IDs de grupos de materias
  }

  validate() {
    const errors = [];
    
    if (!this.estudianteId || isNaN(parseInt(this.estudianteId))) {
      errors.push('ID de estudiante es requerido y debe ser un número');
    }
    
    if (!this.periodoId || isNaN(parseInt(this.periodoId))) {
      errors.push('ID de período académico es requerido y debe ser un número');
    }
    
    if (!Array.isArray(this.grupoMateriaIds)) {
      errors.push('grupoMateriaIds debe ser un array');
    } else if (this.grupoMateriaIds.length === 0) {
      errors.push('Debe seleccionar al menos un grupo de materia');
    } else {
      // Validar que todos los IDs sean números
      const invalidIds = this.grupoMateriaIds.filter(id => isNaN(parseInt(id)));
      if (invalidIds.length > 0) {
        errors.push('Todos los IDs de grupos de materias deben ser números válidos');
      }
    }
    
    return errors;
  }
}

module.exports = CreateInscripcionDto;
