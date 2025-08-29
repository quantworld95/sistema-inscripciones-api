/* prisma/seed.js */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// -------------------------------
//  Datos base de organización
// -------------------------------
const FACULTAD = { codigo: 'FICCT', nombre: 'Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones' };
const CARRERA  = { nombre: 'Ingeniería Informática' };
const PLAN     = { codigo: '187-3', cantSem: 9, plan: 'Plan 187-3' };

// Módulos y aulas de ejemplo (opcional)
const MODULOS = [
  { codigo: 'A' },
  { codigo: 'B' },
  { codigo: 'LAB' }
];
const AULAS = [
  { modulo: 'A', numero: 'A-101' },
  { modulo: 'A', numero: 'A-102' },
  { modulo: 'B', numero: 'B-201' },
  { modulo: 'LAB', numero: 'LAB-1' }
];

// -------------------------------
//  Materias (sigla, nombre, sem, electiva?)
// -------------------------------
const materias = [
  // Sem 1
  { sigla: 'MAT101', nombre: 'Cálculo I', semestre: 1 },
  { sigla: 'INF119', nombre: 'Estructuras Discretas', semestre: 1 },
  { sigla: 'INF110', nombre: 'Introducción a la Informática', semestre: 1 },
  { sigla: 'FIS100', nombre: 'Física I', semestre: 1 },
  { sigla: 'LIN100', nombre: 'Inglés Técnico I', semestre: 1 },

  // Sem 2
  { sigla: 'MAT102', nombre: 'Cálculo II', semestre: 2 },
  { sigla: 'MAT103', nombre: 'Álgebra Lineal', semestre: 2 },
  { sigla: 'INF120', nombre: 'Programación I', semestre: 2 },
  { sigla: 'FIS102', nombre: 'Física II', semestre: 2 },
  { sigla: 'LIN101', nombre: 'Inglés Técnico II', semestre: 2 },

  // Sem 3
  { sigla: 'MAT207', nombre: 'Ecuaciones Diferenciales', semestre: 3 },
  { sigla: 'INF210', nombre: 'Programación II', semestre: 3 },
  { sigla: 'INF211', nombre: 'Arquitectura de Computadoras', semestre: 3 },
  { sigla: 'FIS200', nombre: 'Física III', semestre: 3 },
  { sigla: 'ADM100', nombre: 'Administración', semestre: 3 },

  // Sem 4
  { sigla: 'MAT202', nombre: 'Probabilidad y Estadística I', semestre: 4 },
  { sigla: 'MAT205', nombre: 'Métodos Numéricos', semestre: 4 },
  { sigla: 'INF220', nombre: 'Estructura de Datos I', semestre: 4 },
  { sigla: 'INF221', nombre: 'Programación Ensamblador', semestre: 4 },
  { sigla: 'ADM200', nombre: 'Contabilidad', semestre: 4 },

  // Sem 5
  { sigla: 'MAT302', nombre: 'Probabilidad y Estadística II', semestre: 5 },
  { sigla: 'INF319', nombre: 'Lenguajes Formales', semestre: 5 },
  { sigla: 'INF310', nombre: 'Estructura de Datos II', semestre: 5 },
  { sigla: 'INF318', nombre: 'Programación Lógica y Funcional', semestre: 5 },
  { sigla: 'INF312', nombre: 'Base de Datos I', semestre: 5 },

  // Sem 6
  { sigla: 'MAT329', nombre: 'Investigación Operativa I', semestre: 6 },
  { sigla: 'INF329', nombre: 'Compiladores', semestre: 6 },
  { sigla: 'INF323', nombre: 'Sistemas Operativos I', semestre: 6 },
  { sigla: 'INF342', nombre: 'Sistemas de Información I', semestre: 6 },
  { sigla: 'INF322', nombre: 'Base de Datos II', semestre: 6 },

  // Sem 7
  { sigla: 'MAT419', nombre: 'Investigación Operativa II', semestre: 7 },
  { sigla: 'INF433', nombre: 'Redes I', semestre: 7 },
  { sigla: 'INF413', nombre: 'Sistemas Operativos II', semestre: 7 },
  { sigla: 'INF418', nombre: 'Inteligencia Artificial', semestre: 7 },
  { sigla: 'INF412', nombre: 'Sistemas de Información II', semestre: 7 },

  // Sem 8
  { sigla: 'ECO449', nombre: 'Preparación y Evaluación de Proyectos', semestre: 8 },
  { sigla: 'INF423', nombre: 'Redes II', semestre: 8 },
  { sigla: 'INF428', nombre: 'Sistemas Expertos', semestre: 8 },
  { sigla: 'INF442', nombre: 'Sistemas de Información Geográfica', semestre: 8 },
  { sigla: 'INF422', nombre: 'Ingeniería de Software I', semestre: 8 },

  // Sem 9
  { sigla: 'INF511', nombre: 'Taller de Grado I', semestre: 9 },
  { sigla: 'INF512', nombre: 'Ingeniería de Software II', semestre: 9 },
  { sigla: 'INF513', nombre: 'Tecnología Web', semestre: 9 },
  { sigla: 'INF552', nombre: 'Arquitectura de Software', semestre: 9 },

  // Electivas (ejemplo)
  { sigla: 'ELC101', nombre: 'Modelado y Simulación de Sistemas', semestre: 0, esElectiva: true },
  { sigla: 'ELC102', nombre: 'Programación Gráfica', semestre: 0, esElectiva: true },
  { sigla: 'ELC103', nombre: 'Tópicos Avanzados de Programación', semestre: 0, esElectiva: true },
  { sigla: 'ELC104', nombre: 'Programación de Aplicaciones', semestre: 0, esElectiva: true },
  { sigla: 'ELC105', nombre: 'Sistemas Distribuidos', semestre: 0, esElectiva: true },
  { sigla: 'ELC106', nombre: 'Interacción Hombre–Computador', semestre: 0, esElectiva: true },
  { sigla: 'ELC107', nombre: 'Criptografía y Seguridad', semestre: 0, esElectiva: true },
  { sigla: 'ELC108', nombre: 'Control y Automatización', semestre: 0, esElectiva: true },
];

// Prerrequisitos dirigidos [pre, materia]
const prereqs = [
  // Matemática
  ['MAT101', 'MAT102'],
  ['MAT102', 'MAT207'],
  ['MAT207', 'MAT202'],
  ['MAT202', 'MAT302'],
  ['MAT302', 'MAT329'],
  ['MAT329', 'MAT419'],
  ['MAT102', 'MAT205'],

  // Prog / Estructuras / BD / SO / Redes / Comp / SI
  ['INF110', 'INF120'],
  ['INF120', 'INF210'],
  ['INF210', 'INF220'],
  ['INF220', 'INF310'],
  ['INF220', 'INF312'],
  ['INF312', 'INF322'],
  ['INF210', 'INF318'],
  ['INF211', 'INF221'],
  ['INF220', 'INF323'],
  ['INF323', 'INF413'],
  ['INF323', 'INF433'],
  ['INF433', 'INF423'],
  ['INF319', 'INF329'],
  ['INF310', 'INF329'],
  ['INF312', 'INF342'],
  ['INF342', 'INF412'],

  // IA / Expertos / IS / Taller / Web / Arq Soft
  ['INF319', 'INF418'],
  ['INF418', 'INF428'],
  ['INF342', 'INF422'],
  ['INF422', 'INF512'],
  ['INF422', 'INF552'],
  ['INF322', 'INF513'],
  ['ECO449', 'INF511'],
  ['INF422', 'INF511'],
];

async function main() {
  // 1) Facultad
  const fac = await prisma.facultad.upsert({
    where: { codigo: FACULTAD.codigo },
    update: { nombre: FACULTAD.nombre },
    create: { codigo: FACULTAD.codigo, nombre: FACULTAD.nombre },
    select: { id: true }
  });

  // 2) Carrera (si no tienes campo único, usa findFirst + create)
  let car = await prisma.carrera.findFirst({ where: { nombre: CARRERA.nombre } });
  if (!car) {
    car = await prisma.carrera.create({
      data: { nombre: CARRERA.nombre, facultadId: fac.id },
      select: { id: true }
    });
  }

  // 3) Plan de estudio
  const plan = await prisma.planEstudio.upsert({
    where: { codigo: PLAN.codigo },
    update: { cantSem: PLAN.cantSem, plan: PLAN.plan, carreraId: car.id },
    create: { codigo: PLAN.codigo, cantSem: PLAN.cantSem, plan: PLAN.plan, carreraId: car.id },
    select: { id: true }
  });

  // 4) Módulos y Aulas
  const moduloIdByCode = new Map();
  for (const m of MODULOS) {
    const row = await prisma.modulo.upsert({
      where: { // único compuesto (facultadId, codigo); ajusta si difiere
        facultadId_codigo: { facultadId: fac.id, codigo: m.codigo }
      },
      update: {},
      create: { codigo: m.codigo, facultadId: fac.id },
      select: { id: true, codigo: true }
    });
    moduloIdByCode.set(row.codigo, row.id);
  }
  for (const a of AULAS) {
    const moduloId = moduloIdByCode.get(a.modulo);
    if (!moduloId) continue;
    await prisma.aula.upsert({
      where: { moduloId_numero: { moduloId, numero: a.numero } }, // único compuesto
      update: {},
      create: { numero: a.numero, moduloId }
    });
  }

  // 5) Materias (conectar al Plan)
  const siglaToId = new Map();
  for (const m of materias) {
    const row = await prisma.materia.upsert({
      where: { sigla: m.sigla },
      update: {
        nombre: m.nombre,
        semestre: m.semestre,
        esElectiva: !!m.esElectiva,
        planEstudio: { connect: { id: plan.id } }, // <- evita el error
      },
      create: {
        sigla: m.sigla,
        nombre: m.nombre,
        semestre: m.semestre,
        esElectiva: !!m.esElectiva,
        planEstudio: { connect: { id: plan.id } }, // <- relación requerida
      },
      select: { id: true, sigla: true }
    });
    siglaToId.set(row.sigla, row.id);
  }

  // 6) Prerrequisitos
  for (const [pre, mat] of prereqs) {
    const requisitoId = siglaToId.get(pre);
    const materiaId = siglaToId.get(mat);
    if (!requisitoId || !materiaId) {
      console.warn(`⚠️  Omitido (no encontrado): ${pre} → ${mat}`);
      continue;
    }
    await prisma.materiaPrereq.upsert({
      where: { materiaId_requisitoId: { materiaId, requisitoId } },
      update: {},
      create: { materiaId, requisitoId }
    });
  }

  console.log('✅ Seed completado con plan, carrera, facultad, módulos, aulas, materias y prerequisitos.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
