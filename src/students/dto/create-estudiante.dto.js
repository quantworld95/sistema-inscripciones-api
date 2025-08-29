class CreateEstudianteDto {
  constructor(data) {
    this.registro = data.registro;
    this.nombre = data.nombre;
    this.ci = data.ci;
  }

  validate() {
    const errors = [];
    
    if (!this.registro || this.registro.trim() === '') {
      errors.push('Registro es requerido');
    }
    
    if (!this.nombre || this.nombre.trim() === '') {
      errors.push('Nombre es requerido');
    }
    
    // CI es opcional pero si se proporciona debe tener formato válido
    if (this.ci && this.ci.trim() === '') {
      errors.push('CI no puede estar vacío si se proporciona');
    }
    
    return errors;
  }
}

module.exports = CreateEstudianteDto;
