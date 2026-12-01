import React, { useState } from 'react'
import type { Exercise } from '../../../../../types/exercise'
import { Button } from '../../../../../components/Button/Button'
import { ConfirmDialog } from '../../../../../components/ConfirmDialog/ConfirmDialog'
import { ArrowLeftIcon, TrashIcon } from '../../../../../components/Icons'
import { ExerciseForm } from '../../components/ExerciseForm'
import type { ExerciseFormValues } from '../../components/ExerciseForm'
import { ExerciseCardPreview } from '../../components/ExerciseCardPreview'

interface ExerciseEditProps {
  exercise: Exercise
  onUpdateExercise: (updated: Exercise) => void
  onCancel: () => void
  onDelete: (id: string) => void
}

export const ExerciseEdit: React.FC<ExerciseEditProps> = ({
  exercise, onUpdateExercise, onCancel, onDelete,
}) => {
  // 1. Levantamos el estado inicial del formulario
  const [formValues, setFormValues] = useState<ExerciseFormValues>({
    nombre: exercise.nombre,
    observacion: exercise.observacion,
    imagenUrl: exercise.imagenUrl,
    grupoMuscular: exercise.grupoMuscular,
    tipoEjercicio: exercise.tipoEjercicio,
  })
  
  const [errorNombre, setErrorNombre] = useState<string>('')
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  // 2. Función que actualiza el estado cuando el usuario escribe/toca algo
  const handleFormChange = (field: keyof ExerciseFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    if (field === 'nombre' && errorNombre && value.trim()) {
      setErrorNombre('') // Limpiamos el error si empieza a escribir
    }
  }

  // 3. Función que se ejecuta al tocar "Guardar Cambios"
  const handleSubmit = () => {
    if (!formValues.nombre.trim()) {
      setErrorNombre('El nombre del ejercicio no puede estar vacío.')
      return
    }
    // Unimos el ejercicio original (que tiene el ID y createdAt) con los nuevos valores
    onUpdateExercise({ ...exercise, ...formValues })
  }

  return (
    <div className="search-page-container">
      {/* Cabecera */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <Button
          variante="secundario"
          className="btn-danger-outline"
          onClick={onCancel}
          icono={<ArrowLeftIcon size={18} />}
          style={{ borderColor: 'var(--border-muted)', color: 'var(--text-muted)' }}
        >
          Volver a Consulta
        </Button>
        <span style={{
            background: 'rgba(0, 255, 0, 0.12)', color: 'var(--neon-green)',
            border: '1px solid var(--neon-green)', padding: '0.25rem 0.75rem',
            borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700,
            textTransform: 'uppercase',
          }}>
          Modo Edición
        </span>
      </div>

      {/* Layout Principal */}
      <div className="main-layout" style={{ margin: 0, padding: 0 }}>
        <div className="form-column">
          <ExerciseForm
            currentValues={formValues}
            onFormChange={handleFormChange}
            onSubmit={handleSubmit}
            onCancel={onCancel}
            isEditing={true}
            errorNombre={errorNombre}
          />
        </div>

        <div className="preview-column">
          {/* ¡Magia! El preview lee del estado que actualiza el formulario */}
          <ExerciseCardPreview
            nombre={formValues.nombre}
            observacion={formValues.observacion}
            imagenUrl={formValues.imagenUrl}
            grupoMuscular={formValues.grupoMuscular}
            tipoEjercicio={formValues.tipoEjercicio}
          />

          {/* Zona de eliminar */}
          <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Acción Destructiva</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>¿Deseas eliminar este ejercicio?</div>
            </div>
            <Button
              variante="eliminar"
              className="btn-danger-outline"
              onClick={() => setIsDeleteModalOpen(true)}
              icono={<TrashIcon size={16} />}
            >
              Eliminar
            </Button>
          </div>
        </div>
      </div>

      {/* Modal de confirmación */}
      <ConfirmDialog
        abierto={isDeleteModalOpen}
        titulo="¿Eliminar el ejercicio?"
        mensaje={`¿Estás seguro de eliminar "${exercise.nombre}"?`}
        textoConfirmar="Eliminar"
        variante="eliminar"
        onConfirmar={() => { onDelete(exercise.id); setIsDeleteModalOpen(false); }}
        onCancelar={() => setIsDeleteModalOpen(false)}
      />
    </div>
  )
}