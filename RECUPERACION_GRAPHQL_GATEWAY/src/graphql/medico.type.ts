import { Field, ObjectType, Int } from '@nestjs/graphql';

@ObjectType('Medico')
export class MedicoType {
  @Field(() => Int)
  recup_medicoid!: number;

  @Field()
  recup_matricula!: string;

  @Field()
  recup_nombre!: string;

  @Field()
  recup_especialidad!: string;

  @Field()
  recup_correo!: string;

  @Field()
  recup_disponible!: boolean;
}
