import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RecupCita } from './recup-cita.entity';

@Entity('recup_paciente')
export class RecupPaciente {
  @PrimaryGeneratedColumn()
  recup_pacienteid: number;

  @Column({ type: 'varchar', length: 255 })
  recup_cedula: string;

  @Column({ type: 'varchar', length: 255 })
  recup_nombreCompleto: string;

  @Column({ type: 'date' })
  recup_fechaNacimiento: Date;

  @Column({ type: 'varchar', length: 500 })
  recup_direccion: string;

  @Column({ type: 'varchar', length: 255 })
  recup_email: string;

  @Column({ type: 'varchar', length: 20 })
  recup_telefono: string;

  @OneToMany(() => RecupCita, (cita) => cita.recup_paciente)
  citas: RecupCita[];
}
