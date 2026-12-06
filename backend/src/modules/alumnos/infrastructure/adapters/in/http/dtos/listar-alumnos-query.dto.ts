import { IsOptional, IsString, IsIn } from 'class-validator';

export class ListarAlumnosQueryDto {
  @IsOptional()
  @IsString({ message: 'El término de búsqueda debe ser una cadena de texto.' })
  termino?: string;

  @IsOptional()
  @IsIn(['ACTIVO', 'INACTIVO'], { message: 'El estado debe ser ACTIVO o INACTIVO' })
  estado?: string;
}
