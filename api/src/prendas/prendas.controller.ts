import { Controller, Get, Query } from '@nestjs/common';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { PrendasService, TIPOS, type Tipo } from './prendas.service.js';

class CatalogoQuery {
  @IsOptional() @IsIn(TIPOS) tipo?: Tipo;
  @IsOptional() @IsString() @MaxLength(6) talla?: string;
  @IsOptional() @IsString() @MaxLength(60) buscar?: string;
}

@Controller('prendas')
export class PrendasController {
  constructor(private readonly prendas: PrendasService) {}

  @Get()
  catalogo(@Query() query: CatalogoQuery) {
    return this.prendas.catalogo(query);
  }
}
