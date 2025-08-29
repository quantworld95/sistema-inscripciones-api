class CreateGrupoMateriaDto {
  constructor(data) {
    this.nombre = data.nombre;
    this.materiaId = data.materiaId;
    this.periodoId = data.periodoId;
  }

  validate() {
    const errors = [];
    
    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('Nombre del grupo es requerido');
    }
    
    if (!this.materiaId || isNaN(parseInt(this.materiaId))) {
      errors.push('ID de materia es requerido y debe ser un número');
    }
    
    if (this.periodoId && isNaN(parseInt(this.periodoId))) {
      errors.push('ID de período debe ser un número válido');
    }
    
    return errors;
  }
}

module.exports = CreateGrupoMateriaDto;
