import { IsArray, IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ObjetivoAlumno } from '../../../../../domain/enums/objetivo-alumno.enum';

export class CrearAlumnoDto {
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @IsString({ message: 'El nombre debe ser una cadena de texto.' })
  nombre!: string;

  @IsNotEmpty({ message: 'El apellido es obligatorio.' })
  @IsString({ message: 'El apellido debe ser una cadena de texto.' })
  apellido!: string;

  @IsNotEmpty({ message: 'El DNI es obligatorio.' })
  @IsString({ message: 'El DNI debe ser una cadena de texto.' })
  dni!: string;

  @IsNotEmpty({ message: 'El teléfono es obligatorio.' })
  @IsString({ message: 'El teléfono debe ser una cadena de texto.' })
  telefono!: string;

  @IsNotEmpty({ message: 'El correo es obligatorio.' })
  @IsEmail()
  correo!: string;

  @IsNotEmpty({ message: 'La contraseña es obligatoria.' })
  @IsString({ message: 'La contraseña debe ser una cadena de texto.' })
  contrasenia!: string;

  @IsArray({ message: 'Los objetivos deben ser un arreglo.' })
  @IsEnum(ObjetivoAlumno, { each: true })
  objetivos!: ObjetivoAlumno[];
}