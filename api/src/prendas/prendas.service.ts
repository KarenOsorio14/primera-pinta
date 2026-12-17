import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export const TIPOS = ['CORBATA', 'CAMISA', 'BLAZER', 'CHAQUETA', 'CHALECO', 'PANTALON', 'FALDA', 'VESTIDO', 'ZAPATOS'] as const;
export type Tipo = (typeof TIPOS)[number];

export interface FiltroCatalogo {
  tipo?: Tipo;
  talla?: string;
  buscar?: string;
}

/** HU-01: el catálogo muestra solo prendas disponibles (RN-08). */
@Injectable()
export class PrendasService {
  constructor(private readonly prisma: PrismaService) {}

  catalogo(filtro: FiltroCatalogo = {}) {
    const buscar = filtro.buscar?.trim();
    return this.prisma.prenda.findMany({
      where: {
        estado: 'DISPONIBLE',
        ...(filtro.tipo && { tipo: filtro.tipo }),
        ...(filtro.talla && { talla: filtro.talla.toUpperCase() }),
        ...(buscar && { nombre: { contains: buscar, mode: 'insensitive' as const } }),
      },
      select: { id: true, nombre: true, tipo: true, talla: true, color: true, fotoUrl: true },
      orderBy: { creadaEn: 'desc' },
      take: 60,
    });
  }
}
