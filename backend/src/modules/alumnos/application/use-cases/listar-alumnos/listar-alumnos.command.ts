export class ListarAlumnosCommand {
  constructor(
    public readonly termino?: string,
    public readonly estado?: string,
  ) {}
}
