const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class SchedulingService {
  // === PERÍODOS ACADÉMICOS ===
  async createPeriodoAcademico(createPeriodoDto) {
    try {
      return await prisma.periodoAcademico.create({
        data: {
          codigo: createPeriodoDto.codigo,
          fechaIni: new Date(createPeriodoDto.fechaIni),
          fechaFin: new Date(createPeriodoDto.fechaFin)
        }
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new Error('Ya existe un período académico con este código');
      }
      throw new Error(`Error al crear período académico: ${error.message}`);
    }
  }

  async findAllPeriodosAcademicos() {
    try {
      return await prisma.periodoAcademico.findMany({
        include: {
          inscripciones: {
            include: {
              estudiante: true
            }
          },
          grupos: {
            include: {
              materia: true
            }
          }
        },
        orderBy: {
          fechaIni: 'desc'
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener períodos académicos: ${error.message}`);
    }
  }

  async findPeriodoAcademicoById(id) {
    try {
      const periodo = await prisma.periodoAcademico.findUnique({
        where: { id: parseInt(id) },
        include: {
          inscripciones: {
            include: {
              estudiante: true,
              detalles: {
                include: {
                  grupoMateria: {
                    include: {
                      materia: true
                    }
                  }
                }
              }
            }
          },
          grupos: {
            include: {
              materia: {
                include: {
                  planEstudio: {
                    include: {
                      carrera: true
                    }
                  }
                }
              },
              horarios: {
                include: {
                  aula: {
                    include: {
                      modulo: true
                    }
                  }
                }
              }
            }
          }
        }
      });
      
      if (!periodo) {
        throw new Error('Período académico no encontrado');
      }
      
      return periodo;
    } catch (error) {
      throw new Error(`Error al obtener período académico: ${error.message}`);
    }
  }

  async updatePeriodoAcademico(id, updateData) {
    try {
      const dataToUpdate = {};
      
      if (updateData.codigo) dataToUpdate.codigo = updateData.codigo;
      if (updateData.fechaIni) dataToUpdate.fechaIni = new Date(updateData.fechaIni);
      if (updateData.fechaFin) dataToUpdate.fechaFin = new Date(updateData.fechaFin);

      return await prisma.periodoAcademico.update({
        where: { id: parseInt(id) },
        data: dataToUpdate
      });
    } catch (error) {
      throw new Error(`Error al actualizar período académico: ${error.message}`);
    }
  }

  async deletePeriodoAcademico(id) {
    try {
      return await prisma.periodoAcademico.delete({
        where: { id: parseInt(id) }
      });
    } catch (error) {
      throw new Error(`Error al eliminar período académico: ${error.message}`);
    }
  }

  // === HORARIOS ===
  async createHorario(createHorarioDto) {
    try {
      // Verificar que el grupo de materia y aula existen
      const grupoMateria = await prisma.grupoMateria.findUnique({
        where: { id: parseInt(createHorarioDto.grupoMateriaId) }
      });
      
      if (!grupoMateria) {
        throw new Error('Grupo de materia no encontrado');
      }

      const aula = await prisma.aula.findUnique({
        where: { id: parseInt(createHorarioDto.aulaId) }
      });
      
      if (!aula) {
        throw new Error('Aula no encontrada');
      }

      // Verificar disponibilidad del aula en ese horario
      const conflictoAula = await this.verificarDisponibilidadAula(
        parseInt(createHorarioDto.aulaId),
        createHorarioDto.dia.toUpperCase(),
        createHorarioDto.horaInicio,
        createHorarioDto.horaFinal
      );

      if (conflictoAula) {
        throw new Error(`El aula ya está ocupada en ese horario por: ${conflictoAula.grupoMateria.materia.nombre} - Grupo ${conflictoAula.grupoMateria.nombre}`);
      }

      // Convertir las horas a objetos Date con fecha arbitraria para usar con Prisma
      const fechaBase = '1970-01-01T';
      const horaInicioDateTime = new Date(`${fechaBase}${createHorarioDto.horaInicio}:00Z`);
      const horaFinalDateTime = new Date(`${fechaBase}${createHorarioDto.horaFinal}:00Z`);

      return await prisma.horario.create({
        data: {
          grupoMateriaId: parseInt(createHorarioDto.grupoMateriaId),
          aulaId: parseInt(createHorarioDto.aulaId),
          dia: createHorarioDto.dia.toUpperCase(),
          horaInicio: horaInicioDateTime,
          horaFinal: horaFinalDateTime
        },
        include: {
          grupoMateria: {
            include: {
              materia: true,
              periodo: true
            }
          },
          aula: {
            include: {
              modulo: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al crear horario: ${error.message}`);
    }
  }

  async verificarDisponibilidadAula(aulaId, dia, horaInicio, horaFinal) {
    try {
      const fechaBase = '1970-01-01T';
      const horaInicioDateTime = new Date(`${fechaBase}${horaInicio}:00Z`);
      const horaFinalDateTime = new Date(`${fechaBase}${horaFinal}:00Z`);

      const conflictos = await prisma.horario.findMany({
        where: {
          aulaId: aulaId,
          dia: dia,
          OR: [
            // El nuevo horario empieza durante un horario existente
            {
              AND: [
                { horaInicio: { lte: horaInicioDateTime } },
                { horaFinal: { gt: horaInicioDateTime } }
              ]
            },
            // El nuevo horario termina durante un horario existente
            {
              AND: [
                { horaInicio: { lt: horaFinalDateTime } },
                { horaFinal: { gte: horaFinalDateTime } }
              ]
            },
            // El nuevo horario contiene completamente un horario existente
            {
              AND: [
                { horaInicio: { gte: horaInicioDateTime } },
                { horaFinal: { lte: horaFinalDateTime } }
              ]
            }
          ]
        },
        include: {
          grupoMateria: {
            include: {
              materia: true
            }
          }
        }
      });

      return conflictos.length > 0 ? conflictos[0] : null;
    } catch (error) {
      throw new Error(`Error al verificar disponibilidad: ${error.message}`);
    }
  }

  async findAllHorarios() {
    try {
      return await prisma.horario.findMany({
        include: {
          grupoMateria: {
            include: {
              materia: {
                include: {
                  planEstudio: {
                    include: {
                      carrera: true
                    }
                  }
                }
              },
              periodo: true
            }
          },
          aula: {
            include: {
              modulo: true
            }
          }
        },
        orderBy: [
          { dia: 'asc' },
          { horaInicio: 'asc' }
        ]
      });
    } catch (error) {
      throw new Error(`Error al obtener horarios: ${error.message}`);
    }
  }

  async findHorariosByGrupoMateria(grupoMateriaId) {
    try {
      return await prisma.horario.findMany({
        where: { grupoMateriaId: parseInt(grupoMateriaId) },
        include: {
          grupoMateria: {
            include: {
              materia: true
            }
          },
          aula: {
            include: {
              modulo: true
            }
          }
        },
        orderBy: [
          { dia: 'asc' },
          { horaInicio: 'asc' }
        ]
      });
    } catch (error) {
      throw new Error(`Error al obtener horarios del grupo: ${error.message}`);
    }
  }

  async findHorariosByAula(aulaId) {
    try {
      return await prisma.horario.findMany({
        where: { aulaId: parseInt(aulaId) },
        include: {
          grupoMateria: {
            include: {
              materia: true,
              periodo: true
            }
          },
          aula: {
            include: {
              modulo: true
            }
          }
        },
        orderBy: [
          { dia: 'asc' },
          { horaInicio: 'asc' }
        ]
      });
    } catch (error) {
      throw new Error(`Error al obtener horarios del aula: ${error.message}`);
    }
  }

  async deleteHorario(id) {
    try {
      return await prisma.horario.delete({
        where: { id: parseInt(id) }
      });
    } catch (error) {
      throw new Error(`Error al eliminar horario: ${error.message}`);
    }
  }
}

module.exports = SchedulingService;
