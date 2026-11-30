import React from 'react'
import { EXERCISE_TYPES, MUSCLE_GROUPS } from '../../../../types/exercise'
import type { ExerciseType, MuscleGroup } from '../../../../types/exercise'
import { 
  DumbbellIcon, HeartPulseIcon, FlameIcon, ShieldZapIcon, ActivityIcon 
} from '../../../../components/Icons';

interface ExerciseSelectorsProps {
  tipoEjercicio: ExerciseType
  onChangeTipo: (tipo: ExerciseType) => void
  grupoMuscular: MuscleGroup
  onChangeGrupo: (grupo: MuscleGroup) => void
}

export const ExerciseSelectors: React.FC<ExerciseSelectorsProps> = ({
  tipoEjercicio, onChangeTipo, grupoMuscular, onChangeGrupo
}) => {
  
  const getTypeIcon = (typeId: ExerciseType) => {
    switch (typeId) {
      case 'fuerza': return <DumbbellIcon size={20} />
      case 'cardio': return <HeartPulseIcon size={20} />
      case 'calentamiento': return <FlameIcon size={20} />
      case 'core': return <ShieldZapIcon size={20} />
      case 'estiramiento': return <ActivityIcon size={20} />
      default: return <DumbbellIcon size={20} />
    }
  }

  return (
    <>
      {/* Tipo de Ejercicio */}
      <div className="form-group">
        <label className="field-label">
          <span>Tipo de Ejercicio *</span>
        </label>
        <div className="type-chips-grid">
          {EXERCISE_TYPES.map((type) => {
            const isActive = tipoEjercicio === type.id
            return (
              <button
                key={type.id}
                type="button"
                className={`type-chip ${isActive ? 'active' : ''}`}
                onClick={() => onChangeTipo(type.id)}
                title={type.description}
              >
                <div className="chip-icon">{getTypeIcon(type.id)}</div>
                <div className="chip-label">{type.label}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Grupo Muscular */}
      <div className="form-group">
        <label className="field-label">
          <span>Grupo Muscular *</span>
        </label>
        <div className="muscle-grid">
          {MUSCLE_GROUPS.map((group) => {
            const isActive = grupoMuscular === group.id
            return (
              <button
                key={group.id}
                type="button"
                className={`muscle-chip ${isActive ? 'active' : ''}`}
                onClick={() => onChangeGrupo(group.id)}
              >
                <span>{group.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}