class CreateFacultadDto {
  constructor(data) {
    this.codigo = data.codigo;
    this.nombre = data.nombre;
  }

  validate() {
    const errors = [];
    
    if (!this.codigo || this.codigo.trim() === '') {
      errors.push('Código es requerido');
    }
    
    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('Nombre es requerido');
    }
    
    return errors;
  }
}

module.exports = CreateFacultadDto;
