interface Props {
  fechaInicio: string;
  fechaFin: string;
  errorInicio?: string;
  errorFin?: string;
  onCambiarInicio: (iso: string) => void;
  onCambiarFin: (iso: string) => void;
}

const abrirCalendario = (e: React.MouseEvent<HTMLInputElement>) =>
  e.currentTarget.showPicker?.();

export default function FechasPlanCard({
  fechaInicio, fechaFin, errorInicio, errorFin, onCambiarInicio, onCambiarFin,
}: Props) {
  return (
    <section className="plan-card">
      <h2 className="plan-card__titulo">Período del plan</h2>
      <div className="plan-card__grid-2">
        <label className="plan-campo">
          <span className="plan-card__etiqueta">Fecha de inicio</span>
          <input
            type="date"
            className="plan-input"
            value={fechaInicio}
            onClick={abrirCalendario}
            onChange={(e) => onCambiarInicio(e.target.value)}
          />
          {errorInicio && <span className="plan-card__error">{errorInicio}</span>}
        </label>

        <label className="plan-campo">
          <span className="plan-card__etiqueta">Fecha de fin</span>
          <input
            type="date"
            className="plan-input"
            value={fechaFin}
            min={fechaInicio || undefined}
            onClick={abrirCalendario}
            onChange={(e) => onCambiarFin(e.target.value)}
          />
          {errorFin && <span className="plan-card__error">{errorFin}</span>}
        </label>
      </div>
    </section>
  );
}