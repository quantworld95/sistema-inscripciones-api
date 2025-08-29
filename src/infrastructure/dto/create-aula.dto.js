class CreateAulaDto {
  constructor(data) {
    this.numero = data.numero;
    this.moduloId = data.moduloId;
  }

  validate() {
    const errors = [];
    
    if (!this.numero || this.numero.trim() === '') {
      errors.push('Número del aula es requerido');
    }
    
    if (!this.moduloId || isNaN(parseInt(this.moduloId))) {
      errors.push('ID de módulo es requerido y debe ser un número');
    }
    
    return errors;
  }
}

module.exports = CreateAulaDto;
