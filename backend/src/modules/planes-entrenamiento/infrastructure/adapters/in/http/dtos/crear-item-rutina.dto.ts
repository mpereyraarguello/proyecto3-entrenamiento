import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { TipoEjercicio } from '../../../../../../../shared/domain/enums/tipo-ejercicio.enum';

export class SeriesRepeticionesDto {
  @IsInt({ message: 'Las series deben ser un número entero.' })
  @Min(1, { message: 'Las series deben ser al menos 1.' })
  series!: number;

  @IsInt({ message: 'Las repeticiones deben ser un número entero.' })
  @Min(1, { message: 'Las repeticiones deben ser al menos 1.' })
  repeticiones!: number;
}

export class CrearItemRutinaDto {
  @IsInt({ message: 'El ejercicioId debe ser un número entero.' })
  @Min(1, { message: 'El ejercicioId debe ser mayor a 0.' })
  ejercicioId!: number;

  @IsEnum(TipoEjercicio, { message: 'El tipo de ejercicio no es válido.' })
  tipo!: TipoEjercicio;

  @IsOptional()
  @IsNumber({}, { message: 'El peso inicial debe ser un número.' })
  @Min(0, { message: 'El peso inicial no puede ser negativo.' })
  pesoInicialRecomendado?: number | null;

  @IsOptional()
  @IsString({ message: 'La observación debe ser texto.' })
  observacion?: string | null;

   @IsOptional()
  @IsInt()
  @Min(1)
  series?: number | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  repeticiones?: number | null;
}