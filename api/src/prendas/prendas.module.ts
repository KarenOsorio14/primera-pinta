import { Module } from '@nestjs/common';
import { PrendasController } from './prendas.controller.js';
import { PrendasService } from './prendas.service.js';

@Module({
  controllers: [PrendasController],
  providers: [PrendasService],
})
export class PrendasModule {}
