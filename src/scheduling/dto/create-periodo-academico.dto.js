class CreatePeriodoAcademicoDto {
  constructor(data) {
    this.codigo = data.codigo;
    this.fechaIni = data.fechaIni;
    this.fechaFin = data.fechaFin;
  }

  validate() {
    const errors = [];
    
    if (!this.codigo || this.codigo.trim() === '') {
      errors.push('Código del período es requerido');
    }
    
    if (!this.fechaIni) {
      errors.push('Fecha de inicio es requerida');
    } else {
      const fechaIni = new Date(this.fechaIni);
      if (isNaN(fechaIni.getTime())) {
        errors.push('Fecha de inicio debe ser una fecha válida');
      }
    }
    
    if (!this.fechaFin) {
      errors.push('Fecha de fin es requerida');
    } else {
      const fechaFin = new Date(this.fechaFin);
      if (isNaN(fechaFin.getTime())) {
        errors.push('Fecha de fin debe ser una fecha válida');
      }
    }
    
    // Validar que fecha fin sea mayor que fecha inicio
    if (this.fechaIni && this.fechaFin) {
      const fechaIni = new Date(this.fechaIni);
      const fechaFin = new Date(this.fechaFin);
      if (!isNaN(fechaIni.getTime()) && !isNaN(fechaFin.getTime()) && fechaFin <= fechaIni) {
        errors.push('La fecha de fin debe ser posterior a la fecha de inicio');
      }
    }
    
    return errors;
  }
}

module.exports = CreatePeriodoAcademicoDto;
