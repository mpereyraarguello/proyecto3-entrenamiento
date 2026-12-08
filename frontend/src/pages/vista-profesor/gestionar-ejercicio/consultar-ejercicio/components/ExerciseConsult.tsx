import React, { useState, useEffect, useRef } from 'react'
import { GrupoMuscular, TipoEjercicio, type Exercise } from '../../../../../types/exercise'
import { Button } from '../../../../../components/Button/Button'
import { Badge } from '../../../../../components/Badge/Badge'
import { EmptyState } from '../../../../../components/EmptyState/EmptyState'
import { Modal } from '../../../../../components/Modal/Modal'
import {
  SearchIcon, XIcon, EyeIcon,
  DumbbellIcon, ShieldZapIcon, PlusIcon, MoveIcon,
} from '../../../../../components/Icons'
import { ExerciseDeleteAction } from '../../eliminar-ejercicio/components/ExerciseDeleteAction'
import { useExercises } from '../../../../../context/ExerciseContext'

interface ConsultarEjercicioProps {
  onDeleteExercise: (id: number) => void
  onSelectForEdit: (exercise: Exercise) => void
  onNavigateToRegister: (initialName?: string) => void
}

export const ConsultarEjercicio: React.FC<ConsultarEjercicioProps> = ({
  onDeleteExercise,
  onSelectForEdit,
  onNavigateToRegister,
}) => {
  const { exercises, buscarEjercicios } = useExercises()

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMuscle, setSelectedMuscle] = useState<string>('todos')
  const [selectedType, setSelectedType] = useState<string>('todos')
  const [activeModalExercise, setActiveModalExercise] = useState<Exercise | null>(null)

  const [resultados, setResultados] = useState<Exercise[]>([])
  const [buscando, setBuscando] = useState(false)
  const [errorBusqueda, setErrorBusqueda] = useState<string | null>(null)
  const reqIdRef = useRef(0)

  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedMuscle !== 'todos' || selectedType !== 'todos'

  useEffect(() => {
    const noFilters =
      !searchTerm.trim() && selectedMuscle === 'todos' && selectedType === 'todos'

    if (noFilters) {
      reqIdRef.current++
      setResultados(exercises)
      setBuscando(false)
      setErrorBusqueda(null)
      return
    }

    const myId = ++reqIdRef.current
    setBuscando(true)
    setErrorBusqueda(null)

    const timer = setTimeout(async () => {
      try {
        const r = await buscarEjercicios({
          nombre: searchTerm.trim() || undefined,
          grupoMuscular: selectedMuscle !== 'todos' ? selectedMuscle : undefined,
          tipoEjercicio: selectedType !== 'todos' ? selectedType : undefined,
        })
        if (myId === reqIdRef.current) setResultados(r)
      } catch {
        if (myId === reqIdRef.current) {
          setErrorBusqueda('No se pudieron cargar los resultados.')
          setResultados([])
        }
      } finally {
        if (myId === reqIdRef.current) setBuscando(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchTerm, selectedMuscle, selectedType, exercises, buscarEjercicios])

  const handleClearFilters = () => {
    setSearchTerm('')
    setSelectedMuscle('todos')
    setSelectedType('todos')
  }

  const getTypeIcon = (typeId: string) => {
    switch (typeId) {
      case 'FUERZA': return <DumbbellIcon size={16} />
      case 'CORE': return <ShieldZapIcon size={16} />
      default: return <DumbbellIcon size={16} />
    }
  }

  const selectedMuscleLabel =
    Object.values(GrupoMuscular).find((m) => m === selectedMuscle) || selectedMuscle
  const selectedTypeLabel =
    Object.values(TipoEjercicio).find((t) => t === selectedType) || selectedType

  return (
    <div className="search-page-container">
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
            {Object.values(TipoEjercicio).map((type) => (
              <button
                key={type}
                type="button"
                className={`filter-pill ${selectedType === type ? 'active' : ''}`}
                onClick={() => setSelectedType(type)}
              >
                <span className="pill-icon">{getTypeIcon(type)}</span>
                <span>{type}</span>
              </button>
            ))}
          </div>
        </div>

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
            {Object.values(GrupoMuscular).map((group) => (
              <button
                key={group}
                type="button"
                className={`filter-pill ${selectedMuscle === group ? 'active' : ''}`}
                onClick={() => setSelectedMuscle(group)}
              >
                <span>{group}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="search-status-bar">
          <div className="status-count">
            {buscando ? (
              <>Buscando...</>
            ) : (
              <>
                Mostrando <strong>{resultados.length}</strong> de{' '}
                <strong>{exercises.length}</strong> ejercicios registrados
              </>
            )}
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

      {errorBusqueda && (
        <div style={{ padding: '1rem 0', color: 'var(--color-rojo-bordo)' }}>
          {errorBusqueda}
        </div>
      )}

      {!buscando && !errorBusqueda && resultados.length === 0 ? (
        <EmptyState
          titulo="No se encontraron ejercicios"
          descripcion="No se encontró ningún resultado que coincida con tus criterios actuales."
          accion={
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {hasActiveFilters && (
                <Button type="button" variante="eliminar" onClick={handleClearFilters} icono={<XIcon size={18} />}>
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
        <div className="results-grid" style={{ opacity: buscando ? 0.5 : 1, transition: 'opacity 0.15s' }}>
          {resultados.map((exercise) => (
            <div key={exercise.id} className="result-card">
              <div
                className="result-card-inner"
                onClick={() => setActiveModalExercise(exercise)}
                title="Haz clic para ver la ficha detallada"
              >
                <div className="result-card-white-box">
                  <div className="result-card-icon-top"><MoveIcon size={16} /></div>
                  <img
                    src={exercise.imagenUrl || '/exercise-example.png'}
                    alt={exercise.nombre}
                    className="result-image"
                    onError={(e) => { e.currentTarget.src = '/exercise-example.png' }}
                  />
                  <div className="result-card-name font-colvetica">{exercise.nombre}</div>
                </div>
                <div className="result-meta-area">
                  <div className="result-tags-row">
                    <Badge variante="exito" tamano="chico" className="meta-badge-neon">
                      {exercise.tipoEjercicio}
                    </Badge>
                    {exercise.grupoMuscular.length > 0 ? (
                      exercise.grupoMuscular.map((g) => (
                        <Badge key={g} variante="neutral" tamano="chico">{g}</Badge>
                      ))
                    ) : (
                      <Badge variante="neutral" tamano="chico">Sin grupo</Badge>
                    )}
                  </div>
                  <p className={`result-observation-snippet ${!exercise.observacion ? 'muted' : ''}`}>
                    {exercise.observacion || 'Sin observación técnica registrada.'}
                  </p>
                </div>
              </div>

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
                <ExerciseDeleteAction
                  exercise={exercise}
                  onConfirmDelete={onDeleteExercise}
                  variant="icon"
                  className="action-btn-delete"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        abierto={!!activeModalExercise}
        titulo="Ficha Técnica de Ejercicio"
        onCerrar={() => setActiveModalExercise(null)}
        pie={
          activeModalExercise && (
            <>
              <ExerciseDeleteAction
                exercise={activeModalExercise}
                onConfirmDelete={(id) => {
                  onDeleteExercise(id)
                  setActiveModalExercise(null)
                }}
                variant="text"
              />
              <Button
                type="button"
                variante="primario"
                onClick={() => {
                  onSelectForEdit(activeModalExercise)
                  setActiveModalExercise(null)
                }}
              >
                Editar Ejercicio
              </Button>
            </>
          )
        }
      >
        {activeModalExercise && (
          <div className="modal-body-custom">
            <div className="exercise-card-replica" style={{ margin: '0 auto 1.5rem' }}>
              <div className="card-icon-top-right"><MoveIcon size={18} /></div>
              <div className="card-image-container">
                <img
                  src={activeModalExercise.imagenUrl || '/exercise-example.png'}
                  alt={activeModalExercise.nombre}
                  onError={(e) => { e.currentTarget.src = '/exercise-example.png' }}
                />
              </div>
              <div className="card-title font-colvetica">{activeModalExercise.nombre}</div>
            </div>

            <div className="preview-card-meta">
              <div className="meta-row">
                <span className="meta-label">Tipo de Ejercicio</span>
                <Badge variante="exito" className="meta-badge-neon">
                  {activeModalExercise.tipoEjercicio}
                </Badge>
              </div>
              <div className="meta-row">
                <span className="meta-label">Grupos Musculares</span>
                <span className="meta-value">
                  {activeModalExercise.grupoMuscular.length > 0
                    ? activeModalExercise.grupoMuscular.join(', ')
                    : 'Sin grupo asignado'}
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