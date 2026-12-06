import type { PlanListado } from '../types/plan-entrenamiento.types';
import { TablaConsulta } from '../../../consulta-comun/TablaConsulta';
import { FilaPlan } from './FilaPlan';

interface Props {
  planes: PlanListado[];
  onVerDetalle: (id: string) => void;
}

const COLUMNAS = ['Alumno', 'Plan', 'Fechas', 'Estado', 'Acciones'];

export const TablaPlanes = ({ planes, onVerDetalle }: Props) => (
  <TablaConsulta columnas={COLUMNAS}>
    {planes.map((plan) => (
      <FilaPlan key={plan.id} plan={plan} onVerDetalle={onVerDetalle} />
    ))}
  </TablaConsulta>
);