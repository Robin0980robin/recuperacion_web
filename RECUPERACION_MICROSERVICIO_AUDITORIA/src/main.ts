import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://localhost:5672'],
        queue: 'recup_auditoria_queue',
        queueOptions: {
          durable: true,
        },
      },
    },
  );

  await app.listen();
  console.log(' Microservicio de Auditoría escuchando eventos en RabbitMQ');
  console.log(' Cola: recup_auditoria_queue');
  console.log(' URL: amqp://localhost:5672');
  console.log(' Base de datos: auditoria_historial.db');
}

bootstrap();
