import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('recup_historial_cita')
export class RecupHistorialCita {
  @PrimaryGeneratedColumn()
  recup_historialid: number;

  @Column({ type: 'int' })
  citaId: number;

  @Column({ type: 'varchar', length: 50 })
  estadoAnterior: string;

  @Column({ type: 'varchar', length: 50 })
  estadoNuevo: string;

  @Column({ type: 'varchar', length: 100 })
  fechaCambio: string;

  @CreateDateColumn()
  recup_fechaRegistro: Date;
}
