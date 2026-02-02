import { Field, ObjectType, Int } from '@nestjs/graphql';
import { PacienteType } from './paciente.type';
import { MedicoType } from './medico.type';

@ObjectType('Cita')
export class CitaType {
  @Field(() => Int)
  recup_citaid!: number;

  @Field()
  recup_codigo!: string;

  @Field()
  recup_fechahora!: string;

  @Field()
  recup_motivo!: string;

  @Field()
  recup_estado!: string;

  @Field({ nullable: true })
  recup_diagnostico?: string;

  @Field(() => Int)
  recup_pacienteid!: number;

  @Field(() => Int)
  recup_medicoid!: number;

  @Field(() => PacienteType, { nullable: true })
  recup_paciente?: PacienteType;

  @Field(() => MedicoType, { nullable: true })
  recup_medico?: MedicoType;
}
