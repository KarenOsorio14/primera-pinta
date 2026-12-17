-- CreateEnum
CREATE TYPE "Rol" AS ENUM ('SOLICITANTE', 'ROPERO');

-- CreateEnum
CREATE TYPE "TipoPrenda" AS ENUM ('CORBATA', 'CAMISA', 'BLAZER', 'CHAQUETA', 'CHALECO', 'PANTALON', 'FALDA', 'VESTIDO', 'ZAPATOS');

-- CreateEnum
CREATE TYPE "EstadoPrenda" AS ENUM ('POR_REVISAR', 'DISPONIBLE', 'APARTADA', 'PRESTADA', 'EN_LAVANDERIA', 'RETIRADA');

-- CreateEnum
CREATE TYPE "EstadoPrestamo" AS ENUM ('APARTADO', 'PRESTADO', 'DEVUELTO', 'CANCELADO');

-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "celular" TEXT NOT NULL,
    "rol" "Rol" NOT NULL DEFAULT 'SOLICITANTE',
    "autorizoDatosEn" TIMESTAMP(3) NOT NULL,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Donacion" (
    "id" TEXT NOT NULL,
    "nombreDonante" TEXT NOT NULL,
    "contacto" TEXT,
    "creadaEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Donacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Prenda" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoPrenda" NOT NULL,
    "talla" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "fotoUrl" TEXT NOT NULL,
    "estado" "EstadoPrenda" NOT NULL DEFAULT 'POR_REVISAR',
    "motivoRetiro" TEXT,
    "donacionId" TEXT NOT NULL,
    "creadaEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Prenda_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Prestamo" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "fechaEntrevista" DATE NOT NULL,
    "estado" "EstadoPrestamo" NOT NULL DEFAULT 'APARTADO',
    "recogerHasta" TIMESTAMP(3) NOT NULL,
    "venceEn" TIMESTAMP(3),
    "entregadoEn" TIMESTAMP(3),
    "devueltoEn" TIMESTAMP(3),
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Prestamo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PrestamoPrenda" (
    "prestamoId" TEXT NOT NULL,
    "prendaId" TEXT NOT NULL,
    "devueltaEn" TIMESTAMP(3),
    "volvioDaniada" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "PrestamoPrenda_pkey" PRIMARY KEY ("prestamoId","prendaId")
);

-- CreateTable
CREATE TABLE "EventoPrenda" (
    "id" TEXT NOT NULL,
    "prendaId" TEXT NOT NULL,
    "deEstado" "EstadoPrenda",
    "aEstado" "EstadoPrenda" NOT NULL,
    "usuarioId" TEXT,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EventoPrenda_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_correo_key" ON "Usuario"("correo");

-- CreateIndex
CREATE INDEX "Prenda_estado_tipo_talla_idx" ON "Prenda"("estado", "tipo", "talla");

-- CreateIndex
CREATE UNIQUE INDEX "Prestamo_codigo_key" ON "Prestamo"("codigo");

-- AddForeignKey
ALTER TABLE "Prenda" ADD CONSTRAINT "Prenda_donacionId_fkey" FOREIGN KEY ("donacionId") REFERENCES "Donacion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Prestamo" ADD CONSTRAINT "Prestamo_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrestamoPrenda" ADD CONSTRAINT "PrestamoPrenda_prestamoId_fkey" FOREIGN KEY ("prestamoId") REFERENCES "Prestamo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrestamoPrenda" ADD CONSTRAINT "PrestamoPrenda_prendaId_fkey" FOREIGN KEY ("prendaId") REFERENCES "Prenda"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventoPrenda" ADD CONSTRAINT "EventoPrenda_prendaId_fkey" FOREIGN KEY ("prendaId") REFERENCES "Prenda"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EventoPrenda" ADD CONSTRAINT "EventoPrenda_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
