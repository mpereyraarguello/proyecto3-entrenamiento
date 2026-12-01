import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { CrearRutinaDto } from './crear-rutina.dto';
import { PausaDto } from './pausa.dto';
import { CANTIDAD_RUTINAS_POR_PLAN } from '../../../../../domain/constants/reglas-plan.constants';

export class CrearPlanEntrenamientoDto {
  @IsInt({ message: 'El alumnoId debe ser un número entero.' })
  @Min(1, { message: 'El alumnoId debe ser mayor a 0.' })
  alumnoId!: number;

  @IsInt({ message: 'El objetivoId debe ser un número entero.' })
  @Min(1, { message: 'El objetivoId debe ser mayor a 0.' })
  objetivoId!: number;

  @IsString({ message: 'El nombre debe ser texto.' })
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @MaxLength(150, { message: 'El nombre no puede superar los 150 caracteres.' })
  nombre!: string;

  @IsDateString({}, { message: 'La fecha de inicio debe tener formato ISO (YYYY-MM-DD).' })
  fechaInicio!: string;

  @ValidateNested()
  @Type(() => PausaDto)
  microPausa!: PausaDto;

  @ValidateNested()
  @Type(() => PausaDto)
  macroPausa!: PausaDto;

  @IsArray()
  @ArrayMinSize(CANTIDAD_RUTINAS_POR_PLAN, {
    message: `El plan debe tener exactamente ${CANTIDAD_RUTINAS_POR_PLAN} rutinas.`,
  })
  @ArrayMaxSize(CANTIDAD_RUTINAS_POR_PLAN, {
    message: `El plan debe tener exactamente ${CANTIDAD_RUTINAS_POR_PLAN} rutinas.`,
  })
  @ValidateNested({ each: true })
  @Type(() => CrearRutinaDto)
  rutinas!: CrearRutinaDto[];

  @IsArray()
  @IsInt({ each: true, message: 'Los IDs de calentamiento deben ser números.' })
  calentamientoIds!: number[];

  @IsArray()
  @IsInt({ each: true, message: 'Los IDs de estiramiento deben ser números.' })
  estiramientoIds!: number[];

  @IsArray()
  @IsInt({ each: true, message: 'Los IDs de cardio deben ser números.' })
  cardioIds!: number[];
}