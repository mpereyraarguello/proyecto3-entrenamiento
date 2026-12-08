
import CardEstadistica from "./CardEstadistica";
import BarraProgreso from "./BarraProgreso";
import ListaGrupos from "./ListaGrupos";
import type { GruposTrabajados } from "../../../../types/evolucion";

interface Props {
  grupos: GruposTrabajados;
}

const IconoMusculo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4v16" /><path d="M18 4v16" /><path d="M2 7v10" /><path d="M22 7v10" /><path d="M6 12h12" />
  </svg>
);

export default function CardGruposMusculares({ grupos }: Props) {
  // Solo se cuentan los grupos que el plan contempla (igual que el % del backend)
  const trabajados = grupos.contempladosEnPlan.filter((g:any) => grupos.trabajados.includes(g));
  const pendientes = grupos.contempladosEnPlan.filter((g:any) => !grupos.trabajados.includes(g));

  return (
    <CardEstadistica
      icono={<IconoMusculo />}
      titulo="GRUPOS MUSCULARES TRABAJADOS"
      subtitulo="Cobertura de los grupos musculares que contempla tu plan"
    >
      <div className="estadisticas__grupo-item">
        <div className="estadisticas__grupo-info">
          <span className="estadisticas__grupo-nombre">Cobertura del plan</span>
          <span className="estadisticas__grupo-porcentaje">{Math.round(grupos.porcentaje)}%</span>
        </div>
        <BarraProgreso porcentaje={grupos.porcentaje} variante="musculo" />
      </div>

      <ListaGrupos titulo="Ya trabajados" grupos={trabajados} textoVacio="Todavía no trabajaste ningún grupo." activo />
      <ListaGrupos titulo="Pendientes" grupos={pendientes} textoVacio="¡Ya cubriste todos los grupos de tu plan!" />
    </CardEstadistica>
  );
}