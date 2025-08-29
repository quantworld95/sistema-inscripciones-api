class CreateMateriaDto {
  constructor(data) {
    this.sigla = data.sigla;
    this.nombre = data.nombre;
    this.semestre = data.semestre;
    this.esElectiva = data.esElectiva || false;
    this.planEstudioId = data.planEstudioId;
  }

  validate() {
    const errors = [];
    
    if (!this.sigla || this.sigla.trim() === '') {
      errors.push('Sigla es requerida');
    }
    
    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('Nombre es requerido');
    }
    
    if (!this.semestre || isNaN(parseInt(this.semestre))) {
      errors.push('Semestre es requerido y debe ser un número');
    }
    
    if (!this.planEstudioId || isNaN(parseInt(this.planEstudioId))) {
      errors.push('ID de plan de estudio es requerido y debe ser un número');
    }
    
    return errors;
  }
}

module.exports = CreateMateriaDto;
