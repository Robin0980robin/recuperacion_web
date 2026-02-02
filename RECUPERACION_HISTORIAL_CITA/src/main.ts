import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3002;

  await app.listen(port, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${port}`);
    console.log(`📊 Base de datos SQLite: recuperacion_citas.db`);
    console.log(`📝 Endpoint principal: GET http://localhost:${port}/recup-citas`);
  });
}

bootstrap();
