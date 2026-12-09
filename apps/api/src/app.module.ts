import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { ExplainersController } from './explainers.controller';
import { FormsController } from './forms.controller';

@Module({
  controllers: [ExplainersController, FormsController],
  providers: [PrismaService],
})
export class AppModule {}
