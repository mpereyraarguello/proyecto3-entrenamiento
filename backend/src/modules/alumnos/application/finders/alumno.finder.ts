import { Inject, Injectable } from '@nestjs/common';
import {
  ALUMNO_REPOSITORY,
  type AlumnoRepository,
} from '../../domain/repositories/alumno.repository';
import { AlumnoResponse } from '../responses/alumno.response';
import { AlumnoNoEncontradoException } from '../../domain/exceptions/alumno-no-encontrado.exception';

@Injectable()
export class AlumnoFinder {
    constructor(
        @Inject(ALUMNO_REPOSITORY)
        private readonly repository: AlumnoRepository
    ){}

    async findAll(termino?: string): Promise<AlumnoResponse[]> {
        const alumnos = await this.repository.findAll(termino);
        return alumnos.map((alumno)=> AlumnoResponse.desdeDominio(alumno));
    }

    async findById(id: number): Promise<AlumnoResponse> {
        const alumno = await this.repository.findById(id);
        if(!alumno) throw new AlumnoNoEncontradoException(id);
        return AlumnoResponse.desdeDominio(alumno);
    }
}
    