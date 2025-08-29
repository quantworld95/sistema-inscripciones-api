const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class EnrollmentService {
  // === INSCRIPCIONES ===
  async createInscripcion(createInscripcionDto) {
    try {
      // Verificar que el estudiante y período existan
      const estudiante = await prisma.estudiante.findUnique({
        where: { id: parseInt(createInscripcionDto.estudianteId) }
      });
      
      if (!estudiante) {
        throw new Error('Estudiante no encontrado');
      }

      const periodo = await prisma.periodoAcademico.findUnique({
        where: { id: parseInt(createInscripcionDto.periodoId) }
      });
      
      if (!periodo) {
        throw new Error('Período académico no encontrado');
      }

      // Verificar que no existe una inscripción previa para este estudiante en este período
      const inscripcionExistente = await prisma.inscripcion.findUnique({
        where: {
          estudianteId_periodoId: {
            estudianteId: parseInt(createInscripcionDto.estudianteId),
            periodoId: parseInt(createInscripcionDto.periodoId)
          }
        }
      });

      if (inscripcionExistente) {
        throw new Error('El estudiante ya tiene una inscripción en este período');
      }

      // Verificar que todos los grupos de materias existen
      const gruposValidos = await prisma.grupoMateria.findMany({
        where: {
          id: {
            in: createInscripcionDto.grupoMateriaIds.map(id => parseInt(id))
          }
        }
      });

      if (gruposValidos.length !== createInscripcionDto.grupoMateriaIds.length) {
        throw new Error('Algunos grupos de materias no existen');
      }

      // Crear la inscripción con sus detalles
      const inscripcion = await prisma.inscripcion.create({
        data: {
          estudianteId: parseInt(createInscripcionDto.estudianteId),
          periodoId: parseInt(createInscripcionDto.periodoId),
          detalles: {
            create: createInscripcionDto.grupoMateriaIds.map(grupoId => ({
              grupoMateriaId: parseInt(grupoId)
            }))
          }
        },
        include: {
          estudiante: true,
          periodo: true,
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
      });

      return inscripcion;
    } catch (error) {
      throw new Error(`Error al crear inscripción: ${error.message}`);
    }
  }

  async findAllInscripciones() {
    try {
      return await prisma.inscripcion.findMany({
        include: {
          estudiante: true,
          periodo: true,
          detalles: {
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
                  }
                }
              }
            }
          }
        },
        orderBy: {
          fecha: 'desc'
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener inscripciones: ${error.message}`);
    }
  }

  async findInscripcionesByPeriodo(periodoId) {
    try {
      return await prisma.inscripcion.findMany({
        where: { periodoId: parseInt(periodoId) },
        include: {
          estudiante: true,
          periodo: true,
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
      });
    } catch (error) {
      throw new Error(`Error al obtener inscripciones por período: ${error.message}`);
    }
  }

  async updateNota(updateNotaDto) {
    try {
      const detalle = await prisma.inscrGrupoMateria.findUnique({
        where: {
          inscripcionId_grupoMateriaId: {
            inscripcionId: parseInt(updateNotaDto.inscripcionId),
            grupoMateriaId: parseInt(updateNotaDto.grupoMateriaId)
          }
        }
      });

      if (!detalle) {
        throw new Error('Detalle de inscripción no encontrado');
      }

      return await prisma.inscrGrupoMateria.update({
        where: {
          inscripcionId_grupoMateriaId: {
            inscripcionId: parseInt(updateNotaDto.inscripcionId),
            grupoMateriaId: parseInt(updateNotaDto.grupoMateriaId)
          }
        },
        data: {
          nota: updateNotaDto.nota ? parseFloat(updateNotaDto.nota) : null
        },
        include: {
          inscripcion: {
            include: {
              estudiante: true
            }
          },
          grupoMateria: {
            include: {
              materia: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al actualizar nota: ${error.message}`);
    }
  }

  // === GRUPOS DE MATERIAS ===
  async createGrupoMateria(createGrupoMateriaDto) {
    try {
      return await prisma.grupoMateria.create({
        data: {
          nombre: createGrupoMateriaDto.nombre,
          materiaId: parseInt(createGrupoMateriaDto.materiaId),
          periodoId: createGrupoMateriaDto.periodoId ? parseInt(createGrupoMateriaDto.periodoId) : null
        },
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
      });
    } catch (error) {
      throw new Error(`Error al crear grupo de materia: ${error.message}`);
    }
  }

  async findAllGruposMaterias() {
    try {
      return await prisma.grupoMateria.findMany({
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
          periodo: true,
          horarios: {
            include: {
              aula: {
                include: {
                  modulo: true
                }
              }
            }
          },
          detalles: {
            include: {
              inscripcion: {
                include: {
                  estudiante: true
                }
              }
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener grupos de materias: ${error.message}`);
    }
  }

  async findGruposMateriasByPeriodo(periodoId) {
    try {
      return await prisma.grupoMateria.findMany({
        where: { periodoId: parseInt(periodoId) },
        include: {
          materia: true,
          periodo: true,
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
      });
    } catch (error) {
      throw new Error(`Error al obtener grupos por período: ${error.message}`);
    }
  }

  async getEstudiantesEnGrupo(grupoMateriaId) {
    try {
      const grupo = await prisma.grupoMateria.findUnique({
        where: { id: parseInt(grupoMateriaId) },
        include: {
          materia: true,
          detalles: {
            include: {
              inscripcion: {
                include: {
                  estudiante: true
                }
              }
            }
          }
        }
      });

      if (!grupo) {
        throw new Error('Grupo de materia no encontrado');
      }

      return grupo;
    } catch (error) {
      throw new Error(`Error al obtener estudiantes del grupo: ${error.message}`);
    }
  }
}

module.exports = EnrollmentService;
