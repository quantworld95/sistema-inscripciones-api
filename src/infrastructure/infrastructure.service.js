const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class InfrastructureService {
  // === MÓDULOS ===
  async createModulo(createModuloDto) {
    try {
      // Verificar que la facultad existe
      const facultad = await prisma.facultad.findUnique({
        where: { id: parseInt(createModuloDto.facultadId) }
      });
      
      if (!facultad) {
        throw new Error('Facultad no encontrada');
      }

      return await prisma.modulo.create({
        data: {
          codigo: createModuloDto.codigo,
          facultadId: parseInt(createModuloDto.facultadId)
        },
        include: {
          facultad: true
        }
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new Error('Ya existe un módulo con este código en esta facultad');
      }
      throw new Error(`Error al crear módulo: ${error.message}`);
    }
  }

  async findAllModulos() {
    try {
      return await prisma.modulo.findMany({
        include: {
          facultad: true,
          aulas: true
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener módulos: ${error.message}`);
    }
  }

  async findModuloById(id) {
    try {
      const modulo = await prisma.modulo.findUnique({
        where: { id: parseInt(id) },
        include: {
          facultad: true,
          aulas: {
            include: {
              horarios: {
                include: {
                  grupoMateria: {
                    include: {
                      materia: true,
                      periodo: true
                    }
                  }
                }
              }
            }
          }
        }
      });
      
      if (!modulo) {
        throw new Error('Módulo no encontrado');
      }
      
      return modulo;
    } catch (error) {
      throw new Error(`Error al obtener módulo: ${error.message}`);
    }
  }

  async findModulosByFacultad(facultadId) {
    try {
      return await prisma.modulo.findMany({
        where: { facultadId: parseInt(facultadId) },
        include: {
          facultad: true,
          aulas: true
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener módulos por facultad: ${error.message}`);
    }
  }

  async updateModulo(id, updateData) {
    try {
      const dataToUpdate = {};
      
      if (updateData.codigo) dataToUpdate.codigo = updateData.codigo;
      if (updateData.facultadId) dataToUpdate.facultadId = parseInt(updateData.facultadId);

      return await prisma.modulo.update({
        where: { id: parseInt(id) },
        data: dataToUpdate,
        include: {
          facultad: true
        }
      });
    } catch (error) {
      throw new Error(`Error al actualizar módulo: ${error.message}`);
    }
  }

  async deleteModulo(id) {
    try {
      return await prisma.modulo.delete({
        where: { id: parseInt(id) }
      });
    } catch (error) {
      throw new Error(`Error al eliminar módulo: ${error.message}`);
    }
  }

  // === AULAS ===
  async createAula(createAulaDto) {
    try {
      // Verificar que el módulo existe
      const modulo = await prisma.modulo.findUnique({
        where: { id: parseInt(createAulaDto.moduloId) }
      });
      
      if (!modulo) {
        throw new Error('Módulo no encontrado');
      }

      return await prisma.aula.create({
        data: {
          numero: createAulaDto.numero,
          moduloId: parseInt(createAulaDto.moduloId)
        },
        include: {
          modulo: {
            include: {
              facultad: true
            }
          }
        }
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new Error('Ya existe un aula con este número en este módulo');
      }
      throw new Error(`Error al crear aula: ${error.message}`);
    }
  }

  async findAllAulas() {
    try {
      return await prisma.aula.findMany({
        include: {
          modulo: {
            include: {
              facultad: true
            }
          },
          horarios: {
            include: {
              grupoMateria: {
                include: {
                  materia: true,
                  periodo: true
                }
              }
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener aulas: ${error.message}`);
    }
  }

  async findAulaById(id) {
    try {
      const aula = await prisma.aula.findUnique({
        where: { id: parseInt(id) },
        include: {
          modulo: {
            include: {
              facultad: true
            }
          },
          horarios: {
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
              }
            },
            orderBy: [
              { dia: 'asc' },
              { horaInicio: 'asc' }
            ]
          }
        }
      });
      
      if (!aula) {
        throw new Error('Aula no encontrada');
      }
      
      return aula;
    } catch (error) {
      throw new Error(`Error al obtener aula: ${error.message}`);
    }
  }

  async findAulasByModulo(moduloId) {
    try {
      return await prisma.aula.findMany({
        where: { moduloId: parseInt(moduloId) },
        include: {
          modulo: {
            include: {
              facultad: true
            }
          },
          horarios: {
            include: {
              grupoMateria: {
                include: {
                  materia: true
                }
              }
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener aulas por módulo: ${error.message}`);
    }
  }

  async updateAula(id, updateData) {
    try {
      const dataToUpdate = {};
      
      if (updateData.numero) dataToUpdate.numero = updateData.numero;
      if (updateData.moduloId) dataToUpdate.moduloId = parseInt(updateData.moduloId);

      return await prisma.aula.update({
        where: { id: parseInt(id) },
        data: dataToUpdate,
        include: {
          modulo: {
            include: {
              facultad: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al actualizar aula: ${error.message}`);
    }
  }

  async deleteAula(id) {
    try {
      return await prisma.aula.delete({
        where: { id: parseInt(id) }
      });
    } catch (error) {
      throw new Error(`Error al eliminar aula: ${error.message}`);
    }
  }

  async getAulasDisponibles(dia, horaInicio, horaFinal) {
    try {
      // Obtener todas las aulas
      const todasLasAulas = await prisma.aula.findMany({
        include: {
          modulo: {
            include: {
              facultad: true
            }
          }
        }
      });

      // Obtener aulas ocupadas en ese horario
      const fechaBase = '1970-01-01T';
      const horaInicioDateTime = new Date(`${fechaBase}${horaInicio}:00Z`);
      const horaFinalDateTime = new Date(`${fechaBase}${horaFinal}:00Z`);

      const aulasOcupadas = await prisma.aula.findMany({
        where: {
          horarios: {
            some: {
              dia: dia.toUpperCase(),
              OR: [
                {
                  AND: [
                    { horaInicio: { lte: horaInicioDateTime } },
                    { horaFinal: { gt: horaInicioDateTime } }
                  ]
                },
                {
                  AND: [
                    { horaInicio: { lt: horaFinalDateTime } },
                    { horaFinal: { gte: horaFinalDateTime } }
                  ]
                },
                {
                  AND: [
                    { horaInicio: { gte: horaInicioDateTime } },
                    { horaFinal: { lte: horaFinalDateTime } }
                  ]
                }
              ]
            }
          }
        }
      });

      const idsOcupadas = aulasOcupadas.map(aula => aula.id);
      const aulasDisponibles = todasLasAulas.filter(aula => !idsOcupadas.includes(aula.id));

      return aulasDisponibles;
    } catch (error) {
      throw new Error(`Error al obtener aulas disponibles: ${error.message}`);
    }
  }
}

module.exports = InfrastructureService;
