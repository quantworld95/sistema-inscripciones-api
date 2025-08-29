const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class StudentsService {
  async createEstudiante(createEstudianteDto) {
    try {
      return await prisma.estudiante.create({
        data: {
          registro: createEstudianteDto.registro,
          nombre: createEstudianteDto.nombre,
          ci: createEstudianteDto.ci || null
        }
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new Error('El registro o CI ya existe');
      }
      throw new Error(`Error al crear estudiante: ${error.message}`);
    }
  }

  async findAllEstudiantes() {
    try {
      return await prisma.estudiante.findMany({
        include: {
          inscripciones: {
            include: {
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
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener estudiantes: ${error.message}`);
    }
  }

  async findEstudianteById(id) {
    try {
      const estudiante = await prisma.estudiante.findUnique({
        where: { id: parseInt(id) },
        include: {
          inscripciones: {
            include: {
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
            }
          }
        }
      });
      
      if (!estudiante) {
        throw new Error('Estudiante no encontrado');
      }
      
      return estudiante;
    } catch (error) {
      throw new Error(`Error al obtener estudiante: ${error.message}`);
    }
  }

  async findEstudianteByRegistro(registro) {
    try {
      const estudiante = await prisma.estudiante.findUnique({
        where: { registro },
        include: {
          inscripciones: {
            include: {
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
          }
        }
      });
      
      if (!estudiante) {
        throw new Error('Estudiante no encontrado');
      }
      
      return estudiante;
    } catch (error) {
      throw new Error(`Error al obtener estudiante: ${error.message}`);
    }
  }

  async updateEstudiante(id, updateEstudianteDto) {
    try {
      const updateData = {};
      
      if (updateEstudianteDto.registro !== undefined) {
        updateData.registro = updateEstudianteDto.registro;
      }
      if (updateEstudianteDto.nombre !== undefined) {
        updateData.nombre = updateEstudianteDto.nombre;
      }
      if (updateEstudianteDto.ci !== undefined) {
        updateData.ci = updateEstudianteDto.ci;
      }

      return await prisma.estudiante.update({
        where: { id: parseInt(id) },
        data: updateData
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new Error('El registro o CI ya existe');
      }
      throw new Error(`Error al actualizar estudiante: ${error.message}`);
    }
  }

  async deleteEstudiante(id) {
    try {
      return await prisma.estudiante.delete({
        where: { id: parseInt(id) }
      });
    } catch (error) {
      throw new Error(`Error al eliminar estudiante: ${error.message}`);
    }
  }

  async getEstudianteHistorialAcademico(id) {
    try {
      const estudiante = await prisma.estudiante.findUnique({
        where: { id: parseInt(id) },
        include: {
          inscripciones: {
            include: {
              periodo: true,
              detalles: {
                include: {
                  grupoMateria: {
                    include: {
                      materia: {
                        include: {
                          planEstudio: {
                            include: {
                              carrera: {
                                include: {
                                  facultad: true
                                }
                              }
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
          }
        }
      });
      
      if (!estudiante) {
        throw new Error('Estudiante no encontrado');
      }
      
      return estudiante;
    } catch (error) {
      throw new Error(`Error al obtener historial académico: ${error.message}`);
    }
  }
}

module.exports = StudentsService;
