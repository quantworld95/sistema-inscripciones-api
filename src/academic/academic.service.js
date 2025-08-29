const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class AcademicService {
  // === FACULTADES ===
  async createFacultad(createFacultadDto) {
    try {
      return await prisma.facultad.create({
        data: {
          codigo: createFacultadDto.codigo,
          nombre: createFacultadDto.nombre
        }
      });
    } catch (error) {
      throw new Error(`Error al crear facultad: ${error.message}`);
    }
  }

  async findAllFacultades() {
    try {
      return await prisma.facultad.findMany({
        include: {
          carreras: true,
          modulos: true
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener facultades: ${error.message}`);
    }
  }

  async findFacultadById(id) {
    try {
      const facultad = await prisma.facultad.findUnique({
        where: { id: parseInt(id) },
        include: {
          carreras: true,
          modulos: true
        }
      });
      
      if (!facultad) {
        throw new Error('Facultad no encontrada');
      }
      
      return facultad;
    } catch (error) {
      throw new Error(`Error al obtener facultad: ${error.message}`);
    }
  }

  async updateFacultad(id, updateFacultadDto) {
    try {
      return await prisma.facultad.update({
        where: { id: parseInt(id) },
        data: {
          ...(updateFacultadDto.codigo && { codigo: updateFacultadDto.codigo }),
          ...(updateFacultadDto.nombre && { nombre: updateFacultadDto.nombre })
        }
      });
    } catch (error) {
      throw new Error(`Error al actualizar facultad: ${error.message}`);
    }
  }

  async deleteFacultad(id) {
    try {
      return await prisma.facultad.delete({
        where: { id: parseInt(id) }
      });
    } catch (error) {
      throw new Error(`Error al eliminar facultad: ${error.message}`);
    }
  }

  // === CARRERAS ===
  async createCarrera(createCarreraDto) {
    try {
      return await prisma.carrera.create({
        data: {
          nombre: createCarreraDto.nombre,
          facultadId: parseInt(createCarreraDto.facultadId)
        },
        include: {
          facultad: true
        }
      });
    } catch (error) {
      throw new Error(`Error al crear carrera: ${error.message}`);
    }
  }

  async findAllCarreras() {
    try {
      return await prisma.carrera.findMany({
        include: {
          facultad: true,
          planes: true
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener carreras: ${error.message}`);
    }
  }

  async findCarreraById(id) {
    try {
      const carrera = await prisma.carrera.findUnique({
        where: { id: parseInt(id) },
        include: {
          facultad: true,
          planes: {
            include: {
              materias: true
            }
          }
        }
      });
      
      if (!carrera) {
        throw new Error('Carrera no encontrada');
      }
      
      return carrera;
    } catch (error) {
      throw new Error(`Error al obtener carrera: ${error.message}`);
    }
  }

  // === MATERIAS ===
  async createMateria(createMateriaDto) {
    try {
      return await prisma.materia.create({
        data: {
          sigla: createMateriaDto.sigla,
          nombre: createMateriaDto.nombre,
          semestre: parseInt(createMateriaDto.semestre),
          esElectiva: createMateriaDto.esElectiva,
          planEstudioId: parseInt(createMateriaDto.planEstudioId)
        },
        include: {
          planEstudio: {
            include: {
              carrera: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al crear materia: ${error.message}`);
    }
  }

  async findAllMaterias() {
    try {
      return await prisma.materia.findMany({
        include: {
          planEstudio: {
            include: {
              carrera: {
                include: {
                  facultad: true
                }
              }
            }
          },
          requisitos: {
            include: {
              requisito: true
            }
          },
          esRequisitoDe: {
            include: {
              materia: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener materias: ${error.message}`);
    }
  }

  async findMateriaById(id) {
    try {
      const materia = await prisma.materia.findUnique({
        where: { id: parseInt(id) },
        include: {
          planEstudio: {
            include: {
              carrera: {
                include: {
                  facultad: true
                }
              }
            }
          },
          requisitos: {
            include: {
              requisito: true
            }
          },
          esRequisitoDe: {
            include: {
              materia: true
            }
          },
          grupos: true
        }
      });
      
      if (!materia) {
        throw new Error('Materia no encontrada');
      }
      
      return materia;
    } catch (error) {
      throw new Error(`Error al obtener materia: ${error.message}`);
    }
  }

  async findMateriasBySemestre(semestre) {
    try {
      return await prisma.materia.findMany({
        where: { semestre: parseInt(semestre) },
        include: {
          planEstudio: {
            include: {
              carrera: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Error al obtener materias por semestre: ${error.message}`);
    }
  }
}

module.exports = AcademicService;
