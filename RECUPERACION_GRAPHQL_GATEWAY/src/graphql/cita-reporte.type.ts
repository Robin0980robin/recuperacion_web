import { Field, ObjectType, Int } from '@nestjs/graphql';
import { CitaType } from './cita.type';

@ObjectType('CitaReporte')
export class CitaReporteType {
  @Field(() => Int)
  totalCitas!: number;

  @Field(() => Int)
  citasEnCurso!: number;

  @Field(() => Int)
  citasCompletadas!: number;

  @Field(() => Int)
  citasCanceladas!: number;

  @Field(() => [CitaType])
  citas!: CitaType[];
}
