import React from 'react'
import { 
  DumbbellIcon, HeartPulseIcon, FlameIcon, ShieldZapIcon, ActivityIcon 
} from '../../../../components/Icons';
import{ GrupoMuscular} from '../../../../types/exercise';
import { TipoEjercicio } from '../../../../types/exercise';

interface ExerciseSelectorsProps {
  tipoEjercicio: TipoEjercicio
  onChangeTipo: (tipo: TipoEjercicio) => void
  grupoMuscular: GrupoMuscular
  onChangeGrupo: (grupo: GrupoMuscular) => void
}

export const ExerciseSelectors: React.FC<ExerciseSelectorsProps> = ({
  tipoEjercicio, onChangeTipo, grupoMuscular, onChangeGrupo
}) => {
  
  const getTypeIcon = (typeId: TipoEjercicio) => {
    switch (typeId) {
      case 'CORE': return <ShieldZapIcon size={20} />
      case 'FUERZA': return <DumbbellIcon size={20} />
      case 'CARDIO': return <HeartPulseIcon size={20} />
      case 'ESTIRAMIENTO': return <ActivityIcon size={20} />
      default: return <DumbbellIcon size={20} />
    }
  }

  return (
    <>
      <div className="form-group">
        <label className="field-label">
          <span>Tipo de Ejercicio *</span>
        </label>
        <div className="type-chips-grid">
          {Object.values(TipoEjercicio).map((tipo) => {
            const isActive = tipoEjercicio === tipo
            return (
              <button
                key={tipo}
                type="button"
                className={`type-chip ${isActive ? 'active' : ''}`}
                onClick={() => onChangeTipo(tipo)}
                title={tipo}
              >
                <div className="chip-icon">{getTypeIcon(tipo)}</div>
                <div className="chip-label">{tipo}</div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="form-group">
        <label className="field-label">
          <span>Grupo Muscular *</span>
        </label>
        <div className="muscle-grid">
          {Object.values(GrupoMuscular).map((grupo) => {
            const isActive = grupoMuscular === grupo
            return (
              <button
                key={grupo}
                type="button"
                className={`muscle-chip ${isActive ? 'active' : ''}`}
                onClick={() => onChangeGrupo(grupo)}
              >
                <span>{grupo}</span>
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}