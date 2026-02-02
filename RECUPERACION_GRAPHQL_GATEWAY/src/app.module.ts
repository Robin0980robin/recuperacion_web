import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { HttpModule } from '@nestjs/axios';
import { CitasResolver } from './graphql/citas.resolver';
import { CitasService } from './services/citas.service';

@Module({
  imports: [
    GraphQLModule.forRoot({
      driver: ApolloDriver,
      autoSchemaFile: true,
      playground: true,
      introspection: true,
    } as ApolloDriverConfig),
    HttpModule,
  ],
  providers: [CitasResolver, CitasService],
})
export class AppModule {}
