class CreateCarreraDto {
  constructor(data) {
    this.nombre = data.nombre;
    this.facultadId = data.facultadId;
  }

  validate() {
    const errors = [];
    
    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('Nombre es requerido');
    }
    
    if (!this.facultadId || isNaN(parseInt(this.facultadId))) {
      errors.push('ID de facultad es requerido y debe ser un número');
    }
    
    return errors;
  }
}

module.exports = CreateCarreraDto;
