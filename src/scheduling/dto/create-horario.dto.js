class CreateHorarioDto {
  constructor(data) {
    this.grupoMateriaId = data.grupoMateriaId;
    this.aulaId = data.aulaId;
    this.dia = data.dia;
    this.horaInicio = data.horaInicio;
    this.horaFinal = data.horaFinal;
  }

  validate() {
    const errors = [];
    
    if (!this.grupoMateriaId || isNaN(parseInt(this.grupoMateriaId))) {
      errors.push('ID de grupo de materia es requerido y debe ser un número');
    }
    
    if (!this.aulaId || isNaN(parseInt(this.aulaId))) {
      errors.push('ID de aula es requerido y debe ser un número');
    }
    
    const diasValidos = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'];
    if (!this.dia || !diasValidos.includes(this.dia.toUpperCase())) {
      errors.push(`Día debe ser uno de: ${diasValidos.join(', ')}`);
    }
    
    if (!this.horaInicio) {
      errors.push('Hora de inicio es requerida');
    } else {
      // Validar formato de hora (HH:MM)
      const horaInicioRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!horaInicioRegex.test(this.horaInicio)) {
        errors.push('Hora de inicio debe tener formato HH:MM (24 horas)');
      }
    }
    
    if (!this.horaFinal) {
      errors.push('Hora final es requerida');
    } else {
      // Validar formato de hora (HH:MM)
      const horaFinalRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!horaFinalRegex.test(this.horaFinal)) {
        errors.push('Hora final debe tener formato HH:MM (24 horas)');
      }
    }
    
    // Validar que hora final sea mayor que hora inicio
    if (this.horaInicio && this.horaFinal) {
      const horaInicioRegex = /^([0-1]?[0-9]|2[0-3]):([0-5][0-9])$/;
      const horaFinalRegex = /^([0-1]?[0-9]|2[0-3]):([0-5][0-9])$/;
      
      if (horaInicioRegex.test(this.horaInicio) && horaFinalRegex.test(this.horaFinal)) {
        const [, horaIni, minIni] = this.horaInicio.match(horaInicioRegex);
        const [, horaFin, minFin] = this.horaFinal.match(horaFinalRegex);
        
        const minutosInicio = parseInt(horaIni) * 60 + parseInt(minIni);
        const minutosFinal = parseInt(horaFin) * 60 + parseInt(minFin);
        
        if (minutosFinal <= minutosInicio) {
          errors.push('La hora final debe ser posterior a la hora de inicio');
        }
      }
    }
    
    return errors;
  }
}

module.exports = CreateHorarioDto;
