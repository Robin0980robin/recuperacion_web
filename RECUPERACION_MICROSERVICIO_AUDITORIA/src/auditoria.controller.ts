import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecupHistorialCita } from './entities/recup-historial-cita.entity';

interface CambioEstadoEvent {
  citaId: number;
  estadoAnterior: string;
  estadoNuevo: string;
  fechaCambio: string;
}

@Controller()
export class AuditoriaController {
  constructor(
    @InjectRepository(RecupHistorialCita)
    private readonly historialRepository: Repository<RecupHistorialCita>,
  ) {}

  @EventPattern('recup_cita.estado.cambiado')
  async handleCitaEstadoCambiado(@Payload() data: CambioEstadoEvent) {
    console.log(' Evento recibido: recup_cita.estado.cambiado', data);

    const historial = this.historialRepository.create({
      citaId: data.citaId,
      estadoAnterior: data.estadoAnterior,
      estadoNuevo: data.estadoNuevo,
      fechaCambio: data.fechaCambio,
    });

    await this.historialRepository.save(historial);

    console.log(' Historial guardado en BD:', historial);
  }
}
