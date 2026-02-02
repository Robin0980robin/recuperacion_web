import { CitasService } from '../services/citas.service';
import { CitaType } from '../graphql/cita.type';
import { CitaReporteType } from '../graphql/cita-reporte.type';
export declare class CitasResolver {
    private readonly citasService;
    constructor(citasService: CitasService);
    citas(): Promise<CitaType[]>;
    citasPorEstado(estado: string): Promise<CitaType[]>;
    citasReporte(): Promise<CitaReporteType>;
}
//# sourceMappingURL=citas.resolver.d.ts.map