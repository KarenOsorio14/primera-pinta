import { describe, expect, it, vi } from 'vitest';
import { PrendasService } from './prendas.service.js';

function crear() {
  const findMany = vi.fn().mockResolvedValue([]);
  const service = new PrendasService({ prenda: { findMany } } as never);
  return { service, findMany };
}

describe('PrendasService.catalogo (HU-01)', () => {
  it('solo muestra prendas disponibles', async () => {
    const { service, findMany } = crear();
    await service.catalogo();
    expect(findMany.mock.calls[0][0].where).toEqual({ estado: 'DISPONIBLE' });
  });

  it('filtra por tipo y talla, con la talla en mayúscula', async () => {
    const { service, findMany } = crear();
    await service.catalogo({ tipo: 'PANTALON', talla: 'm' });
    expect(findMany.mock.calls[0][0].where).toEqual({ estado: 'DISPONIBLE', tipo: 'PANTALON', talla: 'M' });
  });

  it('busca por nombre sin importar mayúsculas e ignora búsquedas vacías', async () => {
    const { service, findMany } = crear();
    await service.catalogo({ buscar: '  chaqueta ' });
    expect(findMany.mock.calls[0][0].where.nombre).toEqual({ contains: 'chaqueta', mode: 'insensitive' });
    await service.catalogo({ buscar: '   ' });
    expect(findMany.mock.calls[1][0].where).toEqual({ estado: 'DISPONIBLE' });
  });

  it('no expone el estado ni la donación', async () => {
    const { service, findMany } = crear();
    await service.catalogo();
    const select = findMany.mock.calls[0][0].select;
    expect(select.estado).toBeUndefined();
    expect(select.donacionId).toBeUndefined();
  });
});
