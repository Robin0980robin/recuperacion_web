import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { RecupCita } from '../../entities/recup-cita.entity';
import { RecupCitaService } from './recup-cita.service';
import { RecupCitaController } from './recup-cita.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([RecupCita]),
    ClientsModule.register([
      {
        name: 'AUDITORIA_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'recup_auditoria_queue',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [RecupCitaController],
  providers: [RecupCitaService],
  exports: [RecupCitaService],
})
export class RecupCitaModule {}
