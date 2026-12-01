import React, { useState, useMemo } from 'react'
import type { Exercise } from '../../../../../types/exercise'
import { EXERCISE_TYPES, MUSCLE_GROUPS } from '../../../../../types/exercise'
import { Button } from '../../../../../components/Button/Button'
import { Badge } from '../../../../../components/Badge/Badge'
import { EmptyState } from '../../../../../components/EmptyState/EmptyState'
import { Modal } from '../../../../../components/Modal/Modal'
import {
  SearchIcon, SearchXIcon, XIcon, EyeIcon, 
  DumbbellIcon, HeartPulseIcon, FlameIcon, ShieldZapIcon, ActivityIcon, PlusIcon, MoveIcon,
} from '../../../../../components/Icons'
import { ExerciseDeleteAction } from '../../eliminar-ejercicio/components/ExerciseDeleteAction'

interface ConsultarEjercicioProps {
  exercises: Exercise[]
  onDeleteExercise: (id: string) => void
  onSelectForEdit: (exercise: Exercise) => void
  onNavigateToRegister: (initialName?: string) => void
}

export const ConsultarEjercicio: React.FC<ConsultarEjercicioProps> = ({
  exercises,
  onDeleteExercise,
  onSelectForEdit,
  onNavigateToRegister,
}) => {
  // Estados de búsqueda y filtros
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMuscle, setSelectedMuscle] = useState<string>('todos')
  const [selectedType, setSelectedType] = useState<string>('todos')
  
  // Estados de UI 
  const [activeModalExercise, setActiveModalExercise] = useState<Exercise | null>(null)

  // Tipo de icono según categoría
  const getTypeIcon = (typeId: string) => {
    switch (typeId) {
      case 'fuerza': return <DumbbellIcon size={16} />
      case 'cardio': return <HeartPulseIcon size={16} />
      case 'calentamiento': return <FlameIcon size={16} />
      case 'core': return <ShieldZapIcon size={16} />
      case 'estiramiento': return <ActivityIcon size={16} />
      default: return <DumbbellIcon size={16} />
    }
  }

  // Lógica de filtrado
  const filteredExercises = useMemo(() => {
    const term = searchTerm.toLowerCase().trim()

    return exercises.filter((ex) => {
      const matchesName =
        !term ||
        ex.nombre.toLowerCase().includes(term) ||
        ex.observacion.toLowerCase().includes(term)

      const matchesMuscle =
        selectedMuscle === 'todos' || ex.grupoMuscular === selectedMuscle

      const matchesType =
        selectedType === 'todos' || ex.tipoEjercicio === selectedType

      return matchesName && matchesMuscle && matchesType
    })
  }, [exercises, searchTerm, selectedMuscle, selectedType])

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedMuscle !== 'todos' ||
    selectedType !== 'todos'

  const handleClearFilters = () => {
    setSearchTerm('')
    setSelectedMuscle('todos')
    setSelectedType('todos')
  }

  const selectedMuscleLabel =
    MUSCLE_GROUPS.find((m) => m.id === selectedMuscle)?.label || selectedMuscle
  const selectedTypeLabel =
    EXERCISE_TYPES.find((t) => t.id === selectedType)?.label || selectedType

  return (
    <div className="search-page-container">
      {/* PANEL SUPERIOR DE CONSULTA */}
      <div className="search-control-card">
        <div className="search-header-row">
          <div>
            <h2 className="font-colvetica search-title">Consultar Ejercicios</h2>
            <p className="search-subtitle">
              Busca por nombre, filtra por grupo muscular o tipo de entrenamiento.
            </p>
          </div>

          {hasActiveFilters && (
            <Button
              type="button"
              variante="secundario"
              className="btn-clear-filters"
              onClick={handleClearFilters}
              icono={<XIcon size={16} />}
            >
              Limpiar Filtros
            </Button>
          )}
        </div>


        <div className="search-input-wrapper">
          <div className="search-icon-left">
            <SearchIcon size={20} color="var(--neon-green)" />
          </div>
          <input
            type="text"
            className="search-field-input"
            placeholder="Buscar por nombre (ej: Sentadilla, Press, Plancha...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchTerm('')}
              title="Borrar texto"
            >
              <XIcon size={18} />
            </button>
          )}
        </div>


        <div className="filter-section">
          <span className="filter-section-title">Tipo de Ejercicio:</span>
          <div className="filter-pills-row">
            <button
              type="button"
              className={`filter-pill ${selectedType === 'todos' ? 'active' : ''}`}
              onClick={() => setSelectedType('todos')}
            >
              Todos los tipos
            </button>
            {EXERCISE_TYPES.map((type) => {
              const isActive = selectedType === type.id
              return (
                <button
                  key={type.id}
                  type="button"
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedType(type.id)}
                >
                  <span className="pill-icon">{getTypeIcon(type.id)}</span>
                  <span>{type.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3. Filtro por Grupo Muscular */}
        <div className="filter-section" style={{ marginTop: '1rem' }}>
          <span className="filter-section-title">Grupo Muscular:</span>
          <div className="filter-pills-row">
            <button
              type="button"
              className={`filter-pill ${selectedMuscle === 'todos' ? 'active' : ''}`}
              onClick={() => setSelectedMuscle('todos')}
            >
              Todos los grupos
            </button>
            {MUSCLE_GROUPS.map((group) => {
              const isActive = selectedMuscle === group.id
              return (
                <button
                  key={group.id}
                  type="button"
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedMuscle(group.id)}
                >
                  <span>{group.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Barra de estado con resumen de búsqueda */}
        <div className="search-status-bar">
          <div className="status-count">
            Mostrando <strong>{filteredExercises.length}</strong> de{' '}
            <strong>{exercises.length}</strong> ejercicios registrados
          </div>

          {hasActiveFilters && (
            <div className="active-tags-list">
              {searchTerm && (
                <span className="active-tag">
                  Texto: "{searchTerm}"
                  <button type="button" onClick={() => setSearchTerm('')}>×</button>
                </span>
              )}
              {selectedType !== 'todos' && (
                <span className="active-tag">
                  Tipo: {selectedTypeLabel}
                  <button type="button" onClick={() => setSelectedType('todos')}>×</button>
                </span>
              )}
              {selectedMuscle !== 'todos' && (
                <span className="active-tag">
                  Músculo: {selectedMuscleLabel}
                  <button type="button" onClick={() => setSelectedMuscle('todos')}>×</button>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RESULTADOS O MENSAJE CUANDO NO SE ENCUENTRA */}
      {filteredExercises.length === 0 ? (
        <EmptyState
          icono={<SearchXIcon size={48} color="var(--neon-green)" />}
          titulo="No se encontraron ejercicios"
          descripcion="No encontramos ningún resultado que coincida con tus criterios actuales. Verifica la ortografía o prueba quitando algunos filtros."
          accion={
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {hasActiveFilters && (
                <Button
                  type="button"
                  variante="eliminar"
                  onClick={handleClearFilters}
                  icono={<XIcon size={18} />}
                >
                  Limpiar Criterios
                </Button>
              )}
              <Button
                type="button"
                variante="primario"
                onClick={() => onNavigateToRegister(searchTerm)}
                icono={<PlusIcon size={18} color="#000000" />}
              >
                Registrar {searchTerm ? `"${searchTerm}"` : 'Nuevo Ejercicio'}
              </Button>
            </div>
          }
        />
      ) : (

        <div className="results-grid">
          {filteredExercises.map((exercise) => {
            const muscleObj = MUSCLE_GROUPS.find((m) => m.id === exercise.grupoMuscular)
            const typeObj = EXERCISE_TYPES.find((t) => t.id === exercise.tipoEjercicio)

            return (
              <div key={exercise.id} className="result-card">
                <div
                  className="result-card-inner"
                  onClick={() => setActiveModalExercise(exercise)}
                  title="Haz clic para ver la ficha detallada"
                >
                  <div className="result-card-white-box">
                    <div className="result-card-icon-top">
                      <MoveIcon size={16} />
                    </div>
                    <img
                      src={exercise.imagenUrl || '/exercise-example.png'}
                      alt={exercise.nombre}
                      className="result-image"
                      onError={(e) => { e.currentTarget.src = '/exercise-example.png' }}
                    />
                    <div className="result-card-name font-colvetica">
                      {exercise.nombre}
                    </div>
                  </div>

                  <div className="result-meta-area">
                    <div className="result-tags-row">
                      {/* Usamos Badge genérico con tu clase para el estilo neón */}
                      <Badge variante="exito" tamano="chico" className="meta-badge-neon">
                        {typeObj?.label || exercise.tipoEjercicio}
                      </Badge>
                      {/* Usamos Badge neutral para el músculo */}
                      <Badge variante="neutral" tamano="chico">
                        {muscleObj?.label || exercise.grupoMuscular}
                      </Badge>
                    </div>

                    <p className={`result-observation-snippet ${!exercise.observacion ? 'muted' : ''}`}>
                      {exercise.observacion || 'Sin observación técnica registrada.'}
                    </p>
                  </div>
                </div>

                {/* Barra de acciones */}
                <div className="result-card-actions">
                  <Button
                    type="button"
                    variante="secundario"
                    className="action-btn-view"
                    onClick={() => setActiveModalExercise(exercise)}
                    icono={<EyeIcon size={16} />}
                  >
                    Ver Ficha
                  </Button>
                  <Button
                    type="button"
                    variante="primario"
                    className="action-btn-edit"
                    onClick={() => onSelectForEdit(exercise)}
                  >
                    Editar
                  </Button>
                  {/* Ahora el botón de borrar abre el ConfirmDialog */}
                  <ExerciseDeleteAction
                    exercise={exercise}
                    onConfirmDelete={onDeleteExercise}
                    variant="icon"
                    className="action-btn-delete"
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal
        abierto={!!activeModalExercise}
        titulo="Ficha Técnica de Ejercicio"
        onCerrar={() => setActiveModalExercise(null)}
        pie={
          <>
           <ExerciseDeleteAction
              exercise={activeModalExercise}
              onConfirmDelete={(id) => {
                onDeleteExercise(id)
                setActiveModalExercise(null) // Cerramos el modal después de borrar
              }}
              variant="text"
            />
            <Button
              type="button"
              variante="primario"
              onClick={() => {
                if (activeModalExercise) {
                  onSelectForEdit(activeModalExercise)
                  setActiveModalExercise(null)
                }
              }}
            >
              Editar Ejercicio
            </Button>
          </>
        }
      >
        {activeModalExercise && (
          <div className="modal-body-custom">
            <div className="exercise-card-replica" style={{ margin: '0 auto 1.5rem' }}>
              <div className="card-icon-top-right">
                <MoveIcon size={18} />
              </div>
              <div className="card-image-container">
                <img
                  src={activeModalExercise.imagenUrl || '/exercise-example.png'}
                  alt={activeModalExercise.nombre}
                  onError={(e) => { e.currentTarget.src = '/exercise-example.png' }}
                />
              </div>
              <div className="card-title font-colvetica">
                {activeModalExercise.nombre}
              </div>
            </div>

            <div className="preview-card-meta">
              <div className="meta-row">
                <span className="meta-label">Tipo de Ejercicio</span>
                <Badge variante="exito" className="meta-badge-neon">
                  {EXERCISE_TYPES.find((t) => t.id === activeModalExercise.tipoEjercicio)?.label}
                </Badge>
              </div>
              <div className="meta-row">
                <span className="meta-label">Grupo Muscular</span>
                <span className="meta-value">
                  {MUSCLE_GROUPS.find((m) => m.id === activeModalExercise.grupoMuscular)?.label}
                </span>
              </div>
              {activeModalExercise.observacion && (
                <div>
                  <span className="meta-label" style={{ display: 'block', marginTop: '0.8rem' }}>
                    Observaciones / Técnica:
                  </span>
                  <div className="observation-box" style={{ marginTop: '0.4rem' }}>
                    {activeModalExercise.observacion}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

   
    </div>
  )
}