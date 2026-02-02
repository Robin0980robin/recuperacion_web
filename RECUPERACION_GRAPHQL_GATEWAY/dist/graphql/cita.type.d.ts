import { PacienteType } from './paciente.type';
import { MedicoType } from './medico.type';
export declare class CitaType {
    recup_citaid: number;
    recup_codigo: string;
    recup_fechahora: string;
    recup_motivo: string;
    recup_estado: string;
    recup_diagnostico?: string;
    recup_pacienteid: number;
    recup_medicoid: number;
    recup_paciente?: PacienteType;
    recup_medico?: MedicoType;
}
//# sourceMappingURL=cita.type.d.ts.map