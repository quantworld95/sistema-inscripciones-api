class UpdateFacultadDto {
  constructor(data) {
    this.codigo = data.codigo;
    this.nombre = data.nombre;
  }

  validate() {
    const errors = [];
    
    if (this.codigo !== undefined && (!this.codigo || this.codigo.trim() === '')) {
      errors.push('Código no puede estar vacío');
    }
    
    if (this.nombre !== undefined && (!this.nombre || this.nombre.trim() === '')) {
      errors.push('Nombre no puede estar vacío');
    }
    
    return errors;
  }
}

module.exports = UpdateFacultadDto;
