class UpdateInscripcionNotaDto {
  constructor(data) {
    this.inscripcionId = data.inscripcionId;
    this.grupoMateriaId = data.grupoMateriaId;
    this.nota = data.nota;
  }

  validate() {
    const errors = [];
    
    if (!this.inscripcionId || isNaN(parseInt(this.inscripcionId))) {
      errors.push('ID de inscripción es requerido y debe ser un número');
    }
    
    if (!this.grupoMateriaId || isNaN(parseInt(this.grupoMateriaId))) {
      errors.push('ID de grupo de materia es requerido y debe ser un número');
    }
    
    if (this.nota !== null && this.nota !== undefined) {
      const notaNum = parseFloat(this.nota);
      if (isNaN(notaNum) || notaNum < 0 || notaNum > 100) {
        errors.push('La nota debe ser un número entre 0 y 100');
      }
    }
    
    return errors;
  }
}

module.exports = UpdateInscripcionNotaDto;
