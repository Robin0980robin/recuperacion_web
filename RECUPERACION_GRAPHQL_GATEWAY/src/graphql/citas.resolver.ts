import { Resolver, Query, Args } from '@nestjs/graphql';
import { CitasService } from '../services/citas.service';
import { CitaType } from '../graphql/cita.type';
import { CitaReporteType } from '../graphql/cita-reporte.type';

@Resolver(() => CitaType)
export class CitasResolver {
  constructor(private readonly citasService: CitasService) {}

  @Query(() => [CitaType], { description: 'Obtener todas las citas' })
  async citas(): Promise<CitaType[]> {
    return this.citasService.getAllCitas();
  }

  @Query(() => [CitaType], {
    description: 'Obtener citas filtradas por estado (EN CURSO, COMPLETADA, CANCELADA)',
  })
  async citasPorEstado(
    @Args('estado', { description: 'Estado de la cita' })
    estado: string,
  ): Promise<CitaType[]> {
    return this.citasService.getCitasPorEstado(estado);
  }

  @Query(() => CitaReporteType, {
    description: 'Obtener reporte completo de citas con agregaciones',
  })
  async citasReporte(): Promise<CitaReporteType> {
    return this.citasService.getCitasConReporte();
  }
}
