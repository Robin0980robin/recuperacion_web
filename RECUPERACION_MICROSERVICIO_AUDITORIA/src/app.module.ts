import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecupHistorialCita } from './entities/recup-historial-cita.entity';
import { AuditoriaController } from './auditoria.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'auditoria_historial.db',
      entities: [RecupHistorialCita],
      synchronize: true,
      logging: true,
    }),
    TypeOrmModule.forFeature([RecupHistorialCita]),
  ],
  controllers: [AuditoriaController],
  providers: [],
})
export class AppModule {}
