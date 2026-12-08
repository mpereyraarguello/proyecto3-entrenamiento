import { Inject, Injectable } from '@nestjs/common';
import { SESION_CONSULTA_PORT, type SesionConsultaPort } from '../../ports/sesion-consulta.port';
import { PLAN_CONSULTA_PORT, type PlanConsultaPort } from '../../ports/plan-consulta.port';

export class GruposTrabajadosResponse {
  constructor(
    public readonly porcentaje: number,
    public readonly trabajados: string[],
    public readonly contempladosEnPlan: string[],
  ) {}
}

@Injectable()
export class ObtenerGruposTrabajadosUseCase {
  constructor(
    @Inject(SESION_CONSULTA_PORT) private readonly sesionPort: SesionConsultaPort,
    @Inject(PLAN_CONSULTA_PORT) private readonly planPort: PlanConsultaPort,
  ) {}

  async execute(alumnoId: number): Promise<GruposTrabajadosResponse> {
    const plan = await this.planPort.obtenerPlanActivo(alumnoId);
    if (!plan) return new GruposTrabajadosResponse(0, [], []);

    // 1. Todos los grupos que contempla el plan
    const gruposPlan = new Set<string>();
    plan.rutinas.forEach(r => r.items.forEach(i => i.gruposMusculares.forEach(g => gruposPlan.add(g))));

    // 2. Grupos trabajados (de las sesiones finalizadas)
    const historial = await this.sesionPort.obtenerHistorialPesos(alumnoId, plan.id); 
    const gruposTrabajados = new Set<string>();
    
    historial.forEach(item => {
      item.gruposMusculares.forEach(g => gruposTrabajados.add(g));
    });

    // 3. Calcular porcentaje (intersección)
    let trabajadosDelPlan = 0;
    gruposTrabajados.forEach(g => {
      if (gruposPlan.has(g)) trabajadosDelPlan++;
    });

    const porcentaje = gruposPlan.size > 0 
      ? (trabajadosDelPlan / gruposPlan.size) * 100 
      : 0;

    return new GruposTrabajadosResponse(
      porcentaje,
      Array.from(gruposTrabajados),
      Array.from(gruposPlan),
    );
  }
}