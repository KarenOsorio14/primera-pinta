-- RN-01: una persona solo puede tener un préstamo activo
CREATE UNIQUE INDEX "prestamo_activo_por_usuario"
  ON "Prestamo"("usuarioId")
  WHERE "estado" IN ('APARTADO', 'PRESTADO');

-- RN-03 y RN-05: la devolución no puede quedar antes de la entrevista
ALTER TABLE "Prestamo"
  ADD CONSTRAINT "vence_despues_de_entrevista"
  CHECK ("venceEn" IS NULL OR "venceEn" >= "fechaEntrevista");