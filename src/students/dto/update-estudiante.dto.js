class UpdateEstudianteDto {
  constructor(data) {
    this.registro = data.registro;
    this.nombre = data.nombre;
    this.ci = data.ci;
  }

  validate() {
    const errors = [];
    
    if (this.registro !== undefined && (!this.registro || this.registro.trim() === '')) {
      errors.push('Registro no puede estar vacío');
    }
    
    if (this.nombre !== undefined && (!this.nombre || this.nombre.trim() === '')) {
      errors.push('Nombre no puede estar vacío');
    }
    
    if (this.ci !== undefined && this.ci !== null && this.ci.trim() === '') {
      errors.push('CI no puede estar vacío si se proporciona');
    }
    
    return errors;
  }
}

module.exports = UpdateEstudianteDto;
