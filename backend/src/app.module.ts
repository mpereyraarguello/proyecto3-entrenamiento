import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EjercicioModule } from './modules/ejercicios/infrastructure/ejercicio.module';
import { AlumnosModule } from './modules/alumnos/infrastructure/alumnos.module';
import { SesionesEntrenamientoModule } from './modules/sesiones-entrenamiento/infrastructure/sesiones-entrenamiento.module';
import { typeOrmConfig } from './shared/infrastructure/database/typeorm.config';
import { PlanesEntrenamientoModule } from './modules/planes-entrenamiento/infrastructure/planes-entrenamiento.module';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    TypeOrmModule.forRootAsync(typeOrmConfig()),
    EjercicioModule,
    AlumnosModule,
    SesionesEntrenamientoModule,
    PlanesEntrenamientoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
