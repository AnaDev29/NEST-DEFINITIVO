import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ServicesModule } from './services/services.module';
import { PrismaModule } from './prisma/prisma.module';
import { NegociosModule } from './negocios/negocios.module';
import { EmployeesModule } from './employees/employees.module';

@Module({
  imports: [EmployeesModule, ServicesModule, PrismaModule, NegociosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
