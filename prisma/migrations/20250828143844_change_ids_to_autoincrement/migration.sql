/*
  Warnings:

  - The primary key for the `Aula` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Aula` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Carrera` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Carrera` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Estudiante` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Estudiante` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Facultad` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Facultad` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `GrupoMateria` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `GrupoMateria` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `periodoId` column on the `GrupoMateria` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Horario` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Horario` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `InscrGrupoMateria` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `InscrGrupoMateria` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Inscripcion` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Inscripcion` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Materia` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Materia` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `MateriaPrereq` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `MateriaPrereq` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Modulo` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Modulo` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `PeriodoAcademico` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `PeriodoAcademico` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `PlanEstudio` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `PlanEstudio` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `moduloId` on the `Aula` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `facultadId` on the `Carrera` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `materiaId` on the `GrupoMateria` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `grupoMateriaId` on the `Horario` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `aulaId` on the `Horario` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `inscripcionId` on the `InscrGrupoMateria` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `grupoMateriaId` on the `InscrGrupoMateria` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `estudianteId` on the `Inscripcion` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `periodoId` on the `Inscripcion` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `planEstudioId` on the `Materia` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `materiaId` on the `MateriaPrereq` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `requisitoId` on the `MateriaPrereq` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `facultadId` on the `Modulo` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `carreraId` on the `PlanEstudio` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "public"."Aula" DROP CONSTRAINT "Aula_moduloId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Carrera" DROP CONSTRAINT "Carrera_facultadId_fkey";

-- DropForeignKey
ALTER TABLE "public"."GrupoMateria" DROP CONSTRAINT "GrupoMateria_materiaId_fkey";

-- DropForeignKey
ALTER TABLE "public"."GrupoMateria" DROP CONSTRAINT "GrupoMateria_periodoId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Horario" DROP CONSTRAINT "Horario_aulaId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Horario" DROP CONSTRAINT "Horario_grupoMateriaId_fkey";

-- DropForeignKey
ALTER TABLE "public"."InscrGrupoMateria" DROP CONSTRAINT "InscrGrupoMateria_grupoMateriaId_fkey";

-- DropForeignKey
ALTER TABLE "public"."InscrGrupoMateria" DROP CONSTRAINT "InscrGrupoMateria_inscripcionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Inscripcion" DROP CONSTRAINT "Inscripcion_estudianteId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Inscripcion" DROP CONSTRAINT "Inscripcion_periodoId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Materia" DROP CONSTRAINT "Materia_planEstudioId_fkey";

-- DropForeignKey
ALTER TABLE "public"."MateriaPrereq" DROP CONSTRAINT "MateriaPrereq_materiaId_fkey";

-- DropForeignKey
ALTER TABLE "public"."MateriaPrereq" DROP CONSTRAINT "MateriaPrereq_requisitoId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Modulo" DROP CONSTRAINT "Modulo_facultadId_fkey";

-- DropForeignKey
ALTER TABLE "public"."PlanEstudio" DROP CONSTRAINT "PlanEstudio_carreraId_fkey";

-- AlterTable
ALTER TABLE "public"."Aula" DROP CONSTRAINT "Aula_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "moduloId",
ADD COLUMN     "moduloId" INTEGER NOT NULL,
ADD CONSTRAINT "Aula_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Carrera" DROP CONSTRAINT "Carrera_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "facultadId",
ADD COLUMN     "facultadId" INTEGER NOT NULL,
ADD CONSTRAINT "Carrera_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Estudiante" DROP CONSTRAINT "Estudiante_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Estudiante_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Facultad" DROP CONSTRAINT "Facultad_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Facultad_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."GrupoMateria" DROP CONSTRAINT "GrupoMateria_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "materiaId",
ADD COLUMN     "materiaId" INTEGER NOT NULL,
DROP COLUMN "periodoId",
ADD COLUMN     "periodoId" INTEGER,
ADD CONSTRAINT "GrupoMateria_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Horario" DROP CONSTRAINT "Horario_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "grupoMateriaId",
ADD COLUMN     "grupoMateriaId" INTEGER NOT NULL,
DROP COLUMN "aulaId",
ADD COLUMN     "aulaId" INTEGER NOT NULL,
ADD CONSTRAINT "Horario_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."InscrGrupoMateria" DROP CONSTRAINT "InscrGrupoMateria_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "inscripcionId",
ADD COLUMN     "inscripcionId" INTEGER NOT NULL,
DROP COLUMN "grupoMateriaId",
ADD COLUMN     "grupoMateriaId" INTEGER NOT NULL,
ADD CONSTRAINT "InscrGrupoMateria_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Inscripcion" DROP CONSTRAINT "Inscripcion_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "estudianteId",
ADD COLUMN     "estudianteId" INTEGER NOT NULL,
DROP COLUMN "periodoId",
ADD COLUMN     "periodoId" INTEGER NOT NULL,
ADD CONSTRAINT "Inscripcion_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Materia" DROP CONSTRAINT "Materia_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "planEstudioId",
ADD COLUMN     "planEstudioId" INTEGER NOT NULL,
ADD CONSTRAINT "Materia_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."MateriaPrereq" DROP CONSTRAINT "MateriaPrereq_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "materiaId",
ADD COLUMN     "materiaId" INTEGER NOT NULL,
DROP COLUMN "requisitoId",
ADD COLUMN     "requisitoId" INTEGER NOT NULL,
ADD CONSTRAINT "MateriaPrereq_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Modulo" DROP CONSTRAINT "Modulo_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "facultadId",
ADD COLUMN     "facultadId" INTEGER NOT NULL,
ADD CONSTRAINT "Modulo_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."PeriodoAcademico" DROP CONSTRAINT "PeriodoAcademico_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "PeriodoAcademico_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."PlanEstudio" DROP CONSTRAINT "PlanEstudio_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "carreraId",
ADD COLUMN     "carreraId" INTEGER NOT NULL,
ADD CONSTRAINT "PlanEstudio_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE INDEX "Aula_moduloId_idx" ON "public"."Aula"("moduloId");

-- CreateIndex
CREATE UNIQUE INDEX "Aula_moduloId_numero_key" ON "public"."Aula"("moduloId", "numero");

-- CreateIndex
CREATE INDEX "Carrera_facultadId_idx" ON "public"."Carrera"("facultadId");

-- CreateIndex
CREATE INDEX "GrupoMateria_materiaId_idx" ON "public"."GrupoMateria"("materiaId");

-- CreateIndex
CREATE INDEX "GrupoMateria_periodoId_idx" ON "public"."GrupoMateria"("periodoId");

-- CreateIndex
CREATE INDEX "Horario_grupoMateriaId_idx" ON "public"."Horario"("grupoMateriaId");

-- CreateIndex
CREATE INDEX "Horario_aulaId_dia_horaInicio_horaFinal_idx" ON "public"."Horario"("aulaId", "dia", "horaInicio", "horaFinal");

-- CreateIndex
CREATE INDEX "InscrGrupoMateria_grupoMateriaId_idx" ON "public"."InscrGrupoMateria"("grupoMateriaId");

-- CreateIndex
CREATE UNIQUE INDEX "InscrGrupoMateria_inscripcionId_grupoMateriaId_key" ON "public"."InscrGrupoMateria"("inscripcionId", "grupoMateriaId");

-- CreateIndex
CREATE INDEX "Inscripcion_periodoId_idx" ON "public"."Inscripcion"("periodoId");

-- CreateIndex
CREATE UNIQUE INDEX "Inscripcion_estudianteId_periodoId_key" ON "public"."Inscripcion"("estudianteId", "periodoId");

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
CREATE INDEX "PlanEstudio_carreraId_idx" ON "public"."PlanEstudio"("carreraId");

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
