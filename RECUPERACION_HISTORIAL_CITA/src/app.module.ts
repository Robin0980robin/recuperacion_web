import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecupCitaModule } from './modules/cita/recup-cita.module';
import { RecupPaciente, RecupMedico, RecupCita } from './entities';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'recuperacion_citas.db',
      entities: [RecupPaciente, RecupMedico, RecupCita],
      synchronize: true,
      logging: true,
    }),
    TypeOrmModule.forFeature([RecupPaciente, RecupMedico, RecupCita]),
    RecupCitaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
