import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const prendas = [
  { nombre: 'Chaqueta negra', tipo: 'CHAQUETA', talla: 'M', color: 'Negro', foto: 'chaqueta-negra', estado: 'DISPONIBLE' },
  { nombre: 'Chaleco negro', tipo: 'CHALECO', talla: 'S', color: 'Negro', foto: 'chaleco-negro', estado: 'DISPONIBLE' },
  { nombre: 'Pantalón beige', tipo: 'PANTALON', talla: 'M', color: 'Beige', foto: 'pantalon-beige', estado: 'DISPONIBLE' },
  { nombre: 'Pantalón negro', tipo: 'PANTALON', talla: 'M', color: 'Negro', foto: 'pantalon-negro', estado: 'DISPONIBLE' },
  { nombre: 'Pantalón blanco', tipo: 'PANTALON', talla: 'S', color: 'Blanco', foto: 'pantalon-blanco', estado: 'DISPONIBLE' },
  { nombre: 'Pantalón beige de pinzas', tipo: 'PANTALON', talla: 'M', color: 'Beige', foto: 'pantalon-beige-modelo', estado: 'POR_REVISAR' },
];

async function main() {
  if ((await prisma.prenda.count()) > 0) {
    console.log('Ya hay prendas, no cargo nada.');
    return;
  }
  const donacion = await prisma.donacion.create({ data: { nombreDonante: 'Prueba' } });
  for (const p of prendas) {
    await prisma.prenda.create({
      data: {
        nombre: p.nombre, tipo: p.tipo, talla: p.talla, color: p.color, estado: p.estado,
        fotoUrl: `/fotos/${p.foto}.jpg`, donacionId: donacion.id,
      },
    });
  }
  console.log(`Listo: ${prendas.length} prendas cargadas.`);
}

main().finally(() => prisma.$disconnect());
