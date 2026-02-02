import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  console.log('🚀 GraphQL Gateway iniciando...');
  console.log('📊 Puerto: 3001');
  console.log('🔗 Consumiendo API REST: http://localhost:3002');

  await app.listen(3001);

  console.log('✅ GraphQL Gateway corriendo en http://localhost:3001/graphql');
}

bootstrap().catch((error) => {
  console.error('❌ Error al iniciar:', error);
  process.exit(1);
});
