import React, { useState } from 'react'
import type { Exercise } from '../../../../types/exercise'
import { EXERCISE_TYPES, MUSCLE_GROUPS } from '../../../../types/exercise'

// --- COMPONENTES GENÉRICOS ---
import { Select } from '../../../../components/Select/Select'
import { Button } from '../../../../components/Button/Button'
import { Badge } from '../../../../components/Badge/Badge'
import { EmptyState } from '../../../../components/EmptyState/EmptyState'

// --- ÍCONOS ---
import { TrashIcon, MoveIcon } from '../../../../components/Icons'

interface ExerciseListProps {
  exercises: Exercise[]
  onDeleteExercise: (id: string) => void
  onSelectForEdit?: (exercise: Exercise) => void
}

export const ExerciseList: React.FC<ExerciseListProps> = ({
  exercises,
  onDeleteExercise,
  onSelectForEdit,
}) => {
  const [filterType, setFilterType] = useState<string>('todos')
  const [filterMuscle, setFilterMuscle] = useState<string>('todos')

  const filteredExercises = exercises.filter((ex) => {
    const matchesType = filterType === 'todos' || ex.tipoEjercicio === filterType
    const matchesMuscle = filterMuscle === 'todos' || ex.grupoMuscular === filterMuscle
    return matchesType && matchesMuscle
  })

  // Preparar opciones para los Selects genéricos
  const opcionesTipo = [
    { valor: 'todos', etiqueta: 'Todos los Tipos' },
    ...EXERCISE_TYPES.map((t) => ({ valor: t.id, etiqueta: t.label }))
  ]

  const opcionesMusculo = [
    { valor: 'todos', etiqueta: 'Todos los Grupos Musculares' },
    ...MUSCLE_GROUPS.map((m) => ({ valor: m.id, etiqueta: m.label }))
  ]

  return (
    <section className="catalog-section">
      <div className="catalog-card">
        <div className="catalog-header">
          <div>
            <h3 className="font-colvetica">
              Ejercicios Registrados ({filteredExercises.length})
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.2rem' }}>
              Base de datos local de movimientos y fichas de entrenamiento
            </p>
          </div>

          {/* Filtros Refactorizados */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ width: '200px' }}>
              <Select
                label="Tipo" // Le pasamos un label corto para que se vea bien
                opciones={opcionesTipo}
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                placeholder={undefined} // Quitamos el placeholder porque ya tenemos "Todos"
              />
            </div>

            <div style={{ width: '220px' }}>
              <Select
                label="Grupo Muscular"
                opciones={opcionesMusculo}
                value={filterMuscle}
                onChange={(e) => setFilterMuscle(e.target.value)}
                placeholder={undefined}
              />
            </div>
          </div>
        </div>

        {/* Estado Vacío Refactorizado */}
        {filteredExercises.length === 0 ? (
          <EmptyState
            titulo="No se encontraron ejercicios"
            descripcion="No hay ejercicios con los filtros seleccionados. Probá cambiando los filtros o crea uno nuevo."
            icono={<MoveIcon size={48} color="var(--text-muted)" />}
          />
        ) : (
          /* Grilla de Resultados */
          <div className="catalog-grid">
            {filteredExercises.map((exercise) => {
              const muscleObj = MUSCLE_GROUPS.find((m) => m.id === exercise.grupoMuscular)
              const typeObj = EXERCISE_TYPES.find((t) => t.id === exercise.tipoEjercicio)

              return (
                <div key={exercise.id} className="exercise-item-card">
                  <div className="item-card-top">
                    <img
                      src={exercise.imagenUrl || '/exercise-example.png'}
                      alt={exercise.nombre}
                      className="item-image"
                      onError={(e) => { e.currentTarget.src = '/exercise-example.png' }}
                    />

                    <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
                      {onSelectForEdit && (
                        <Button
                          type="button"
                          variante="secundario"
                          className="item-delete-btn"
                          title="Cargar en formulario"
                          style={{ color: 'var(--neon-green)', padding: '0.2rem' }}
                          onClick={() => onSelectForEdit(exercise)}
                          icono={<MoveIcon size={16} />}
                        />
                      )}
                      <Button
                        type="button"
                        variante="eliminar"
                        className="item-delete-btn"
                        title="Eliminar ejercicio"
                        style={{ padding: '0.2rem' }}
                        onClick={() => onDeleteExercise(exercise.id)}
                        icono={<TrashIcon size={16} />}
                      />
                    </div>
                  </div>

                  <div>
                    <h4
                      className="font-colvetica"
                      style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '0.35rem' }}
                    >
                      {exercise.nombre}
                    </h4>

                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {/* Badges Genéricos manteniendo tus estilos */}
                      <Badge variante="exito" tamano="chico" className="meta-badge-neon">
                        {typeObj?.label || exercise.tipoEjercicio}
                      </Badge>
                      <Badge variante="neutral" tamano="chico">
                        {muscleObj?.label || exercise.grupoMuscular}
                      </Badge>
                    </div>
                  </div>

                  {exercise.observacion && (
                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {exercise.observacion}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}