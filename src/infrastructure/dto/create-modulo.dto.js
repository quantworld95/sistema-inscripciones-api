class CreateModuloDto {
  constructor(data) {
    this.codigo = data.codigo;
    this.facultadId = data.facultadId;
  }

  validate() {
    const errors = [];
    
    if (!this.codigo || this.codigo.trim() === '') {
      errors.push('Código del módulo es requerido');
    }
    
    if (!this.facultadId || isNaN(parseInt(this.facultadId))) {
      errors.push('ID de facultad es requerido y debe ser un número');
    }
    
    return errors;
  }
}

module.exports = CreateModuloDto;
