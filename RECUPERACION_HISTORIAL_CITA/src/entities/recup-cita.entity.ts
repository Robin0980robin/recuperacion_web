import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { RecupPaciente } from './recup-paciente.entity';
import { RecupMedico } from './recup-medico.entity';

@Entity('recup_cita')
export class RecupCita {
  @PrimaryGeneratedColumn()
  recup_citaid: number;

  @Column({ type: 'varchar', length: 100 })
  recup_codigo: string;

  @Column({ type: 'datetime' })
  recup_fechahora: Date;

  @Column({ type: 'varchar', length: 500 })
  recup_motivo: string;

  @Column({ type: 'varchar', length: 50 })
  recup_estado: string;

  @Column({ type: 'text', nullable: true })
  recup_diagnostico: string;

  @Column({ type: 'int' })
  recup_pacienteid: number;

  @Column({ type: 'int' })
  recup_medicoid: number;

  @ManyToOne(() => RecupPaciente, (paciente) => paciente.citas)
  @JoinColumn({ name: 'recup_pacienteid' })
  recup_paciente: RecupPaciente;

  @ManyToOne(() => RecupMedico, (medico) => medico.citas)
  @JoinColumn({ name: 'recup_medicoid' })
  recup_medico: RecupMedico;
}
