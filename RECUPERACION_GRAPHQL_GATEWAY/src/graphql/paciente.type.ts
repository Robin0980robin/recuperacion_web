import { Field, ObjectType, Int } from '@nestjs/graphql';

@ObjectType('Paciente')
export class PacienteType {
  @Field(() => Int)
  recup_pacienteid!: number;

  @Field()
  recup_cedula!: string;

  @Field()
  recup_nombreCompleto!: string;

  @Field()
  recup_fechaNacimiento!: string;

  @Field()
  recup_direccion!: string;

  @Field()
  recup_email!: string;

  @Field()
  recup_telefono!: string;
}
