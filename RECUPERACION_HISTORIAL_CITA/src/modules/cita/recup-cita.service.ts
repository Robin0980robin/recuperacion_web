import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { RecupCita } from '../../entities/recup-cita.entity';
import { CreateRecupCitaDto, UpdateRecupCitaDto } from '../../dtos';

@Injectable()
export class RecupCitaService {
  constructor(
    @InjectRepository(RecupCita)
    private readonly citaRepository: Repository<RecupCita>,
    @Inject('AUDITORIA_SERVICE')
    private readonly auditoriaClient: ClientProxy,
  ) {}

  /**
   * Crear una nueva cita
   */
  async create(createRecupCitaDto: CreateRecupCitaDto): Promise<RecupCita> {
    const cita = this.citaRepository.create(createRecupCitaDto);
    return await this.citaRepository.save(cita);
  }

  /**
   * Obtener todas las citas
   */
  async findAll(): Promise<RecupCita[]> {
    return await this.citaRepository.find({
      relations: ['recup_paciente', 'recup_medico'],
    });
  }

  /**
   * Obtener una cita por ID
   */
  async findOne(id: number): Promise<RecupCita> {
    return await this.citaRepository.findOne({
      where: { recup_citaid: id },
      relations: ['recup_paciente', 'recup_medico'],
    });
  }

  /**
   * Actualizar una cita
   */
  async update(
    id: number,
    updateRecupCitaDto: UpdateRecupCitaDto,
  ): Promise<RecupCita> {
    // Obtener el estado anterior
    const citaAnterior = await this.findOne(id);
    const estadoAnterior = citaAnterior?.recup_estado || 'DESCONOCIDO';

    // Actualizar la cita
    await this.citaRepository.update(
      { recup_citaid: id },
      updateRecupCitaDto,
    );

    const citaActualizada = await this.findOne(id);

    // Emitir evento
    if (updateRecupCitaDto.recup_estado && updateRecupCitaDto.recup_estado !== estadoAnterior) {
      const evento = {
        citaId: id,
        estadoAnterior: estadoAnterior,
        estadoNuevo: updateRecupCitaDto.recup_estado,
        fechaCambio: new Date().toISOString(),
      };

      console.log(' Emitiendo evento recup_cita.estado.cambiado:', evento);

      this.auditoriaClient.emit('recup_cita.estado.cambiado', evento);
    }

    return citaActualizada;
  }

  /**
   * Eliminar una cita
   */
  async remove(id: number): Promise<void> {
    await this.citaRepository.delete({ recup_citaid: id });
  }
}
