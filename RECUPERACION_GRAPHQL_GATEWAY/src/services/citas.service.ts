import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { CitaType } from '../graphql/cita.type';

@Injectable()
export class CitasService {
  private readonly REST_API_URL = 'http://localhost:3002';

  constructor(private readonly httpService: HttpService) {}

  async getAllCitas(): Promise<CitaType[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<CitaType[]>(`${this.REST_API_URL}/recup-citas`)
      );
      return response.data || [];
    } catch (error: any) {
      console.error('❌ Error al conectar con API REST:', error?.message || error);
      throw new Error('No se pudo conectar con el backend REST');
    }
  }

  async getCitasPorEstado(estado: string): Promise<CitaType[]> {
    const citas = await this.getAllCitas();
    return citas.filter(
      (cita) => cita.recup_estado.toUpperCase() === estado.toUpperCase()
    );
  }

  async getCitasConReporte(): Promise<any> {
    const citas = await this.getAllCitas();

    const estadoMap: { [key: string]: number } = {
      'EN CURSO': 0,
      'COMPLETADA': 0,
      'CANCELADA': 0,
    };

    citas.forEach((cita) => {
      const estado = cita.recup_estado.toUpperCase();
      if (estadoMap.hasOwnProperty(estado)) {
        estadoMap[estado]++;
      }
    });

    return {
      totalCitas: citas.length,
      citasEnCurso: estadoMap['EN CURSO'],
      citasCompletadas: estadoMap['COMPLETADA'],
      citasCanceladas: estadoMap['CANCELADA'],
      citas,
    };
  }
}
