import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RecupCita } from './recup-cita.entity';

@Entity('recup_medico')
export class RecupMedico {
  @PrimaryGeneratedColumn()
  recup_medicoid: number;

  @Column({ type: 'varchar', length: 255 })
  recup_matricula: string;

  @Column({ type: 'varchar', length: 255 })
  recup_nombre: string;

  @Column({ type: 'varchar', length: 255 })
  recup_especialidad: string;

  @Column({ type: 'varchar', length: 255 })
  recup_correo: string;

  @Column({ type: 'boolean', default: true })
  recup_disponible: boolean;

  @OneToMany(() => RecupCita, (cita) => cita.recup_medico)
  citas: RecupCita[];
}
