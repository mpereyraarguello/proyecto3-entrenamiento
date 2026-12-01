// ✅ ASÍ DEBE QUEDAR
import { DomainEvent } from '../../../../shared/domain/domain-event.base';

export class PlanCreadoEvent extends DomainEvent {
  constructor(
    public readonly planId: number,
    public readonly alumnoId: number,
    ocurridoEn: Date,
  ) {
    super(String(planId), ocurridoEn);
  }

  getNombreEvento(): string {
    return 'PlanCreado';
  }
}