import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { PrendasModule } from './prendas/prendas.module.js';

@Module({
  imports: [PrismaModule, PrendasModule],
})
export class AppModule {}
