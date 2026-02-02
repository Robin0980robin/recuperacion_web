import { HttpService } from '@nestjs/axios';
import { CitaType } from '../graphql/cita.type';
export declare class CitasService {
    private readonly httpService;
    private readonly REST_API_URL;
    constructor(httpService: HttpService);
    getAllCitas(): Promise<CitaType[]>;
    getCitasPorEstado(estado: string): Promise<CitaType[]>;
    getCitasConReporte(): Promise<any>;
}
//# sourceMappingURL=citas.service.d.ts.map