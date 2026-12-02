export class RegistrarAvanceSesionCommand {
  constructor(
    public readonly sesionId: number,
    public readonly series: { ejercicioId: number; numeroSerie: number; peso: number; repeticiones: number }[],
    public readonly bloques: { calentamiento?: boolean; cardio?: boolean; estiramiento?: boolean },
  ) {}
}