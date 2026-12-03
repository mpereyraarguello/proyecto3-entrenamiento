import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlumnoOrmEntity } from '../../../modules/alumnos/infrastructure/adapters/out/persistence/orm-entities/alumno.orm-entity';
import { EjercicioOrmEntity } from '../../../modules/ejercicios/infrastructure/adapters/out/persistence/orm-entities/ejercicio.orm-entity';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(AlumnoOrmEntity)
    private readonly alumnoRepo: Repository<AlumnoOrmEntity>,
    @InjectRepository(EjercicioOrmEntity)
    private readonly ejercicioRepo: Repository<EjercicioOrmEntity>,
  ) {}

  async ejecutarSeed(): Promise<void> {
    await this.seedEjercicios();
    await this.seedAlumnos();
  }

  private async seedEjercicios(): Promise<void> {
    this.logger.log('Revisando ejercicios...');
    
    const ejerciciosAInsertar = [
      // --- FUERZA (20) ---
      { nombre: 'Sentadilla con barra', tipoEjercicio: 'FUERZA', gruposMusculares: ['PIERNAS', 'GLUTEOS'], observacion: 'Espalda recta.', imagenUrl: 'https://i.postimg.cc/281NGrsF/sentadilla-Con-Barra.jpg' },
      { nombre: 'Prensa 45 grados', tipoEjercicio: 'FUERZA', gruposMusculares: ['PIERNAS'], observacion: 'No bloquear rodillas.', imagenUrl: 'https://i.postimg.cc/zDt1TVcK/prensa45grados.jpg' },
      { nombre: 'Peso muerto convencional', tipoEjercicio: 'FUERZA', gruposMusculares: ['ESPALDA', 'PIERNAS'], observacion: 'Cuidar zona lumbar.', imagenUrl: 'https://i.postimg.cc/DfjK18Mm/pesomuertoconvencional.jpg' },
      { nombre: 'Press de banca plano', tipoEjercicio: 'FUERZA', gruposMusculares: ['PECHO', 'BRAZOS'], observacion: 'Bajar al pecho.', imagenUrl: 'https://i.postimg.cc/nVRtqCPY/pressbancaplano.jpg' },
      { nombre: 'Press inclinado con mancuernas', tipoEjercicio: 'FUERZA', gruposMusculares: ['PECHO'], observacion: 'Controlar el descenso.', imagenUrl: 'https://i.postimg.cc/3rSH2dcZ/pressinclinadoconmancuernas.jpg' },
      { nombre: 'Remo con barra', tipoEjercicio: 'FUERZA', gruposMusculares: ['ESPALDA'], observacion: 'Llevar a la panza.', imagenUrl: 'https://i.postimg.cc/MZP81vF5/remoconbarra.jpg' },
      { nombre: 'Jalón al pecho en polea', tipoEjercicio: 'FUERZA', gruposMusculares: ['ESPALDA'], observacion: 'Abrir bien el pecho.', imagenUrl: 'https://i.postimg.cc/xjxSLc4T/jalonalpechoconpolea.jpg' },
      { nombre: 'Vuelos laterales', tipoEjercicio: 'FUERZA', gruposMusculares: ['HOMBROS'], observacion: 'No usar impulso.', imagenUrl: 'https://i.postimg.cc/1581BskB/vueloslaterales.jpg' },
      { nombre: 'Press militar con barra', tipoEjercicio: 'FUERZA', gruposMusculares: ['HOMBROS'], observacion: 'Core apretado.', imagenUrl: 'https://i.postimg.cc/G371vH5Q/pressmilitarconbarra.jpg' },
      { nombre: 'Curl de bíceps con mancuernas', tipoEjercicio: 'FUERZA', gruposMusculares: ['BRAZOS'], observacion: 'Codos pegados al torso.', imagenUrl: 'https://i.postimg.cc/Y0sK7sW1/Curldebicepsconmancuernas.jpg' },
      { nombre: 'Extensión de tríceps en polea', tipoEjercicio: 'FUERZA', gruposMusculares: ['BRAZOS'], observacion: 'Estirar bien el codo.', imagenUrl: 'https://i.postimg.cc/brBcPBt5/Extensiondetricepsenpolea.jpg' },
      { nombre: 'Zancadas con mancuernas', tipoEjercicio: 'FUERZA', gruposMusculares: ['PIERNAS', 'GLUTEOS'], observacion: 'Paso largo.', imagenUrl: 'https://i.postimg.cc/MKnJ5qCY/Zancadasconmancuernas.jpg' },
      { nombre: 'Peso muerto rumano', tipoEjercicio: 'FUERZA', gruposMusculares: ['PIERNAS', 'GLUTEOS'], observacion: 'Sentir el estiramiento.', imagenUrl: 'https://i.postimg.cc/wxfdD7GD/Pesomuertorumano.jpg' },
      { nombre: 'Aperturas con mancuernas', tipoEjercicio: 'FUERZA', gruposMusculares: ['PECHO'], observacion: 'Ligera flexión de codos.', imagenUrl: 'https://i.postimg.cc/0jBRvBwb/Aperturasconmancuernas.jpg' },
      { nombre: 'Face pull en polea', tipoEjercicio: 'FUERZA', gruposMusculares: ['HOMBROS', 'ESPALDA'], observacion: 'Tirar hacia la cara.', imagenUrl: 'https://i.postimg.cc/fyrnsr91/Facepullenpolea.jpg' },
      { nombre: 'Gemelos de pie', tipoEjercicio: 'FUERZA', gruposMusculares: ['PIERNAS'], observacion: 'Rango completo.', imagenUrl: 'https://i.postimg.cc/9X8jyrnV/Gemelosdepie.jpg' },
      { nombre: 'Curl martillo', tipoEjercicio: 'FUERZA', gruposMusculares: ['BRAZOS'], observacion: 'Muñeca neutra.', imagenUrl: 'https://i.postimg.cc/nrPbxPDY/Curlmartillo.jpg' },
      { nombre: 'Fondos en paralelas', tipoEjercicio: 'FUERZA', gruposMusculares: ['PECHO', 'BRAZOS'], observacion: 'Bajar controlado.', imagenUrl: 'https://i.postimg.cc/7hW84W2d/Fondosenparalelas.jpg' },
      { nombre: 'Dominadas', tipoEjercicio: 'FUERZA', gruposMusculares: ['ESPALDA'], observacion: 'Si no llegás, usar goma.', imagenUrl: 'https://i.postimg.cc/SRvF4vMd/Dominadas.jpg' },
      { nombre: 'Hip thrust', tipoEjercicio: 'FUERZA', gruposMusculares: ['GLUTEOS'], observacion: 'Apretar glúteos arriba.', imagenUrl: 'https://i.postimg.cc/mZXG7t5Z/Hip-Trust.jpg' },

      // --- CORE (10) ---
      { nombre: 'Plancha frontal', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: '30 segundos.', imagenUrl: 'https://i.postimg.cc/G371vH5Y/Planchafrontal.jpg' },
      { nombre: 'Plancha lateral', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: '20 segundos por lado.', imagenUrl: 'https://i.postimg.cc/3rSH2dcg/Planchalateral.jpg' },
      { nombre: 'Crunch abdominal', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Sin tirar del cuello.', imagenUrl: 'https://i.postimg.cc/J02V82k3/Crunchabdominal.jpg' },
      { nombre: 'Elevación de piernas', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Lumbar pegada al piso.', imagenUrl: 'https://i.postimg.cc/yxb4KbZv/Elevaciondepiernas.jpg' },
      { nombre: 'Mountain climbers', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Ritmo constante.', imagenUrl: 'https://i.postimg.cc/44LTpmSd/Mountainclimbers.jpg' },
      { nombre: 'Russian twists', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Girar el torso.', imagenUrl: 'https://i.postimg.cc/1581Bskp/Russiantwists.jpg' },
      { nombre: 'Ab wheel rollouts', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'No arquear espalda.', imagenUrl: 'https://i.postimg.cc/kG43kmBW/Abwheelrollouts.jpg' },
      { nombre: 'Hollow hold', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Mantener 20 seg.', imagenUrl: 'https://i.postimg.cc/nVRtqCPH/Hollowhold.jpg' },
      { nombre: 'Dead bug', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Coordinación.', imagenUrl: 'https://i.postimg.cc/WzHLVHk7/Deadbug.jpg' },
      { nombre: 'Bicicleta abdominal', tipoEjercicio: 'CORE', gruposMusculares: ['ABDOMINALES'], observacion: 'Lento y controlado.', imagenUrl: 'https://i.postimg.cc/NFzqtzHL/Bicicletaabdominal.jpg' },

      // --- CARDIO (5) ---
      { nombre: 'Cinta continua', tipoEjercicio: 'CARDIO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '20 min a ritmo moderado.', imagenUrl: 'https://i.postimg.cc/rsPXTPrW/Cintacontinua.jpg' },
      { nombre: 'Bicicleta fija', tipoEjercicio: 'CARDIO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '15 min.', imagenUrl: 'https://i.postimg.cc/L5bKSb1P/Bicicletafija.jpg' },
      { nombre: 'Elíptica', tipoEjercicio: 'CARDIO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: 'Mantener ritmo.', imagenUrl: 'https://i.postimg.cc/VvVQwVCK/Eliptica.jpg' },
      { nombre: 'Remo ergómetro', tipoEjercicio: 'CARDIO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '10 min.', imagenUrl: 'https://i.postimg.cc/66jNCymz/Remoergometro.jpg' },
      { nombre: 'Salto de cuerda', tipoEjercicio: 'CARDIO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '3 rondas de 2 min.', imagenUrl: 'https://i.postimg.cc/Wbdc8TBG/Saltodecuerda.jpg' },

      // --- CALENTAMIENTO (11) ---
      { nombre: 'Movilidad articular general', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '5 min.', imagenUrl: 'https://i.postimg.cc/kM1dWBpG/Movilidad-Articular-General.png' },
      { nombre: 'Trote suave en el lugar', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '3 min.', imagenUrl: 'https://i.postimg.cc/sDMCmskK/troteenellugar.png' },
      { nombre: 'Rotación de hombros', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '20 reps.', imagenUrl: 'https://i.postimg.cc/WpWP0hHX/rotaciondehombros.png' },
      { nombre: 'Círculos de cadera', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '10 por lado.', imagenUrl: 'https://i.postimg.cc/vTNFyNVf/circulo-De-Cadera.png' },
      { nombre: 'Balanceo de piernas', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: 'Frontal y lateral.', imagenUrl: 'https://i.postimg.cc/fyrnsr90/balanceodepiernas.png' },
      { nombre: 'Rotación de muñecas y tobillos', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '10 reps.', imagenUrl: 'https://i.postimg.cc/L6JFD2cP/rotacion-De-Tobillos.jpg' },
      { nombre: 'Rotación de muñecas', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '15 reps por muñeca.', imagenUrl: 'https://i.postimg.cc/ZKWzH4Gp/rotacion-Muneca.png' }, // 👈 AGREGADO
      { nombre: 'Jumping jacks suaves', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '2 min.', imagenUrl: 'https://i.postimg.cc/tRSHFYMs/jumpingjackssuave.png' },
      { nombre: 'Sentadillas al aire', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '15 reps.', imagenUrl: 'https://i.postimg.cc/SNnbdkBL/sentadilla-Al-Aire.jpg' },
      { nombre: 'Zancadas dinámicas', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '10 por pierna.', imagenUrl: 'https://i.postimg.cc/1581BskH/Zancada-Dinamica.jpg' },
      { nombre: 'Activación de glúteo con banda', tipoEjercicio: 'CALENTAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '15 por lado.', imagenUrl: 'https://i.postimg.cc/yxb4KbZg/activaciongluteoconbanda.png' },

      // --- ESTIRAMIENTO (5) ---
      { nombre: 'Estiramiento de isquiotibiales', tipoEjercicio: 'ESTIRAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '30 seg por pierna.', imagenUrl: 'https://i.postimg.cc/7hW84W2W/estiramientodeisquiotibiales.jpg' },
      { nombre: 'Estiramiento de cuádriceps', tipoEjercicio: 'ESTIRAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '20 seg por pierna.', imagenUrl: 'https://i.postimg.cc/J02V82kT/Estiramientodecuadriceps.jpg' },
      { nombre: 'Estiramiento de pecho en pared', tipoEjercicio: 'ESTIRAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '30 seg.', imagenUrl: 'https://i.postimg.cc/Y0sK7sWV/Estiramientodepechoenpared.jpg' },
      { nombre: 'Estiramiento de espalda (gato-camello)', tipoEjercicio: 'ESTIRAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '10 reps.', imagenUrl: 'https://i.postimg.cc/rsPXTPrn/Estiramientodeespalda(gato-camello).png' },
      { nombre: 'Estiramiento de gemelos', tipoEjercicio: 'ESTIRAMIENTO', gruposMusculares: ['SIN_GRUPO_MUSCULAR'], observacion: '30 seg por pierna.', imagenUrl: 'https://i.postimg.cc/mk5f45H6/Estiramientodegemelos.jpg' },
    ];

    for (const data of ejerciciosAInsertar) {
      try {
        await this.ejercicioRepo
          .createQueryBuilder()
          .insert()
          .into(EjercicioOrmEntity)
          .values(data as any)
          .orUpdate(
            ['tipo_ejercicio', 'grupos_musculares', 'observacion', 'imagen_url'],
            ['nombre'] 
          )
          .execute();
          
        this.logger.log(`✅ Ejercicio procesado: ${data.nombre}`);
      } catch (error) {
        this.logger.error(`❌ Error al insertar ${data.nombre}:`, error);
      }
    }
    this.logger.log('Revisión de ejercicios completada.');
  }

  private async seedAlumnos(): Promise<void> {
    this.logger.log('Revisando alumnos...');

    const alumnosAInsertar = [
      { nombre: 'Juan', apellido: 'Pérez', dni: '11111111', telefono: '1100000001', correo: 'juan.perez@test.com', contrasenia: 'pass1234', objetivos: ['GANANCIA_MUSCULAR'], activo: true, creadoEn: new Date() },
      { nombre: 'María', apellido: 'Gómez', dni: '22222222', telefono: '1100000002', correo: 'maria.gomez@test.com', contrasenia: 'pass1234', objetivos: ['PERDIDA_PESO'], activo: true, creadoEn: new Date() },
      { nombre: 'Carlos', apellido: 'López', dni: '33333333', telefono: '1100000003', correo: 'carlos.lopez@test.com', contrasenia: 'pass1234', objetivos: ['RESISTENCIA_CARDIOVASCULAR'], activo: true, creadoEn: new Date() },
      { nombre: 'Ana', apellido: 'Martínez', dni: '44444444', telefono: '1100000004', correo: 'ana.martinez@test.com', contrasenia: 'pass1234', objetivos: ['TONIFICACION', 'FLEXIBILIDAD_MOVILIDAD'], activo: true, creadoEn: new Date() },
      { nombre: 'Luis', apellido: 'Rodríguez', dni: '55555555', telefono: '1100000005', correo: 'luis.rodriguez@test.com', contrasenia: 'pass1234', objetivos: ['MANTENIMIENTO_FISICO'], activo: true, creadoEn: new Date() },
      { nombre: 'Laura', apellido: 'Fernández', dni: '66666666', telefono: '1100000006', correo: 'laura.fernandez@test.com', contrasenia: 'pass1234', objetivos: ['REHABILITACION'], activo: true, creadoEn: new Date() },
      { nombre: 'Diego', apellido: 'Sánchez', dni: '77777777', telefono: '1100000007', correo: 'diego.sanchez@test.com', contrasenia: 'pass1234', objetivos: ['RENDIMIENTO_DEPORTIVO'], activo: true, creadoEn: new Date() },
      { nombre: 'Sofía', apellido: 'Romero', dni: '88888888', telefono: '1100000008', correo: 'sofia.romero@test.com', contrasenia: 'pass1234', objetivos: ['PERDIDA_PESO', 'TONIFICACION'], activo: true, creadoEn: new Date() },
      { nombre: 'Javier', apellido: 'Díaz', dni: '99999999', telefono: '1100000009', correo: 'javier.diaz@test.com', contrasenia: 'pass1234', objetivos: ['GANANCIA_MUSCULAR', 'RENDIMIENTO_DEPORTIVO'], activo: true, creadoEn: new Date() },
      { nombre: 'Valeria', apellido: 'Torres', dni: '10101010', telefono: '1100000010', correo: 'valeria.torres@test.com', contrasenia: 'pass1234', objetivos: ['FLEXIBILIDAD_MOVILIDAD'], activo: true, creadoEn: new Date() },
    ];

    for (const data of alumnosAInsertar) {
      try {
        await this.alumnoRepo
          .createQueryBuilder()
          .insert()
          .into(AlumnoOrmEntity)
          .values(data as any)
          .orUpdate(
            ['nombre', 'apellido', 'telefono', 'correo', 'contrasenia', 'objetivos'], 
            ['dni']
          )
          .execute();
          
        this.logger.log(`✅ Alumno procesado: ${data.nombre} ${data.apellido}`);
      } catch (error) {
        this.logger.error(`❌ Error al insertar ${data.nombre}:`, error);
      }
    }
    this.logger.log('Revisión de alumnos completada.');
  }
}