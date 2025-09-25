import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //Lanza un error si del cliente(body) llegan atributos no estipulados en el dto

      forbidNonWhitelisted: true, // Ignora atributos no relacionados en el dto pero estos atributos deben tener alguna validacion

      transform: true, // Transforma los tipos de datos segun el dto
    })
  );
  app.enableCors()
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
