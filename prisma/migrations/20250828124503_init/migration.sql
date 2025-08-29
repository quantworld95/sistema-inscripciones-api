-- CreateEnum
CREATE TYPE "public"."DiaSemana" AS ENUM ('LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO');

-- CreateTable
CREATE TABLE "public"."Facultad" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,

    CONSTRAINT "Facultad_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Carrera" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "facultadId" TEXT NOT NULL,

    CONSTRAINT "Carrera_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PlanEstudio" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "cantSem" INTEGER NOT NULL,
    "plan" TEXT,
    "carreraId" TEXT NOT NULL,

    CONSTRAINT "PlanEstudio_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Materia" (
    "id" TEXT NOT NULL,
    "sigla" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "semestre" INTEGER NOT NULL,
    "esElectiva" BOOLEAN NOT NULL DEFAULT false,
    "planEstudioId" TEXT NOT NULL,

    CONSTRAINT "Materia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MateriaPrereq" (
    "id" TEXT NOT NULL,
    "materiaId" TEXT NOT NULL,
    "requisitoId" TEXT NOT NULL,

    CONSTRAINT "MateriaPrereq_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Modulo" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "facultadId" TEXT NOT NULL,

    CONSTRAINT "Modulo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Aula" (
    "id" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "moduloId" TEXT NOT NULL,

    CONSTRAINT "Aula_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PeriodoAcademico" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "fechaIni" TIMESTAMP(3) NOT NULL,
    "fechaFin" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PeriodoAcademico_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Estudiante" (
    "id" TEXT NOT NULL,
    "registro" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "ci" TEXT,

    CONSTRAINT "Estudiante_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."GrupoMateria" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "materiaId" TEXT NOT NULL,
    "periodoId" TEXT,

    CONSTRAINT "GrupoMateria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Horario" (
    "id" TEXT NOT NULL,
    "grupoMateriaId" TEXT NOT NULL,
    "aulaId" TEXT NOT NULL,
    "dia" "public"."DiaSemana" NOT NULL,
    "horaInicio" TIME(0) NOT NULL,
    "horaFinal" TIME(0) NOT NULL,

    CONSTRAINT "Horario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Inscripcion" (
    "id" TEXT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "estudianteId" TEXT NOT NULL,
    "periodoId" TEXT NOT NULL,

    CONSTRAINT "Inscripcion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."InscrGrupoMateria" (
    "id" TEXT NOT NULL,
    "inscripcionId" TEXT NOT NULL,
    "grupoMateriaId" TEXT NOT NULL,
    "nota" DOUBLE PRECISION,

    CONSTRAINT "InscrGrupoMateria_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Facultad_codigo_key" ON "public"."Facultad"("codigo");

-- CreateIndex
CREATE INDEX "Carrera_facultadId_idx" ON "public"."Carrera"("facultadId");

-- CreateIndex
CREATE UNIQUE INDEX "PlanEstudio_codigo_key" ON "public"."PlanEstudio"("codigo");

-- CreateIndex
CREATE INDEX "PlanEstudio_carreraId_idx" ON "public"."PlanEstudio"("carreraId");

-- CreateIndex
CREATE UNIQUE INDEX "Materia_sigla_key" ON "public"."Materia"("sigla");

-- CreateIndex
CREATE INDEX "Materia_planEstudioId_idx" ON "public"."Materia"("planEstudioId");

-- CreateIndex
CREATE INDEX "MateriaPrereq_requisitoId_idx" ON "public"."MateriaPrereq"("requisitoId");

-- CreateIndex
CREATE UNIQUE INDEX "MateriaPrereq_materiaId_requisitoId_key" ON "public"."MateriaPrereq"("materiaId", "requisitoId");

-- CreateIndex
CREATE INDEX "Modulo_facultadId_idx" ON "public"."Modulo"("facultadId");

-- CreateIndex
CREATE UNIQUE INDEX "Modulo_facultadId_codigo_key" ON "public"."Modulo"("facultadId", "codigo");

-- CreateIndex
CREATE INDEX "Aula_moduloId_idx" ON "public"."Aula"("moduloId");

-- CreateIndex
CREATE UNIQUE INDEX "Aula_moduloId_numero_key" ON "public"."Aula"("moduloId", "numero");

-- CreateIndex
CREATE UNIQUE INDEX "PeriodoAcademico_codigo_key" ON "public"."PeriodoAcademico"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Estudiante_registro_key" ON "public"."Estudiante"("registro");

-- CreateIndex
CREATE UNIQUE INDEX "Estudiante_ci_key" ON "public"."Estudiante"("ci");

-- CreateIndex
CREATE INDEX "GrupoMateria_materiaId_idx" ON "public"."GrupoMateria"("materiaId");

-- CreateIndex
CREATE INDEX "GrupoMateria_periodoId_idx" ON "public"."GrupoMateria"("periodoId");

-- CreateIndex
CREATE INDEX "Horario_grupoMateriaId_idx" ON "public"."Horario"("grupoMateriaId");

-- CreateIndex
CREATE INDEX "Horario_aulaId_dia_horaInicio_horaFinal_idx" ON "public"."Horario"("aulaId", "dia", "horaInicio", "horaFinal");

-- CreateIndex
CREATE INDEX "Inscripcion_periodoId_idx" ON "public"."Inscripcion"("periodoId");

-- CreateIndex
CREATE UNIQUE INDEX "Inscripcion_estudianteId_periodoId_key" ON "public"."Inscripcion"("estudianteId", "periodoId");

-- CreateIndex
CREATE INDEX "InscrGrupoMateria_grupoMateriaId_idx" ON "public"."InscrGrupoMateria"("grupoMateriaId");

-- CreateIndex
CREATE UNIQUE INDEX "InscrGrupoMateria_inscripcionId_grupoMateriaId_key" ON "public"."InscrGrupoMateria"("inscripcionId", "grupoMateriaId");

-- AddForeignKey
ALTER TABLE "public"."Carrera" ADD CONSTRAINT "Carrera_facultadId_fkey" FOREIGN KEY ("facultadId") REFERENCES "public"."Facultad"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PlanEstudio" ADD CONSTRAINT "PlanEstudio_carreraId_fkey" FOREIGN KEY ("carreraId") REFERENCES "public"."Carrera"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Materia" ADD CONSTRAINT "Materia_planEstudioId_fkey" FOREIGN KEY ("planEstudioId") REFERENCES "public"."PlanEstudio"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MateriaPrereq" ADD CONSTRAINT "MateriaPrereq_materiaId_fkey" FOREIGN KEY ("materiaId") REFERENCES "public"."Materia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MateriaPrereq" ADD CONSTRAINT "MateriaPrereq_requisitoId_fkey" FOREIGN KEY ("requisitoId") REFERENCES "public"."Materia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Modulo" ADD CONSTRAINT "Modulo_facultadId_fkey" FOREIGN KEY ("facultadId") REFERENCES "public"."Facultad"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Aula" ADD CONSTRAINT "Aula_moduloId_fkey" FOREIGN KEY ("moduloId") REFERENCES "public"."Modulo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GrupoMateria" ADD CONSTRAINT "GrupoMateria_materiaId_fkey" FOREIGN KEY ("materiaId") REFERENCES "public"."Materia"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GrupoMateria" ADD CONSTRAINT "GrupoMateria_periodoId_fkey" FOREIGN KEY ("periodoId") REFERENCES "public"."PeriodoAcademico"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Horario" ADD CONSTRAINT "Horario_grupoMateriaId_fkey" FOREIGN KEY ("grupoMateriaId") REFERENCES "public"."GrupoMateria"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Horario" ADD CONSTRAINT "Horario_aulaId_fkey" FOREIGN KEY ("aulaId") REFERENCES "public"."Aula"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Inscripcion" ADD CONSTRAINT "Inscripcion_estudianteId_fkey" FOREIGN KEY ("estudianteId") REFERENCES "public"."Estudiante"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Inscripcion" ADD CONSTRAINT "Inscripcion_periodoId_fkey" FOREIGN KEY ("periodoId") REFERENCES "public"."PeriodoAcademico"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."InscrGrupoMateria" ADD CONSTRAINT "InscrGrupoMateria_inscripcionId_fkey" FOREIGN KEY ("inscripcionId") REFERENCES "public"."Inscripcion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."InscrGrupoMateria" ADD CONSTRAINT "InscrGrupoMateria_grupoMateriaId_fkey" FOREIGN KEY ("grupoMateriaId") REFERENCES "public"."GrupoMateria"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
