import React, { useState } from 'react'
import type { Exercise, ExerciseType, MuscleGroup } from '../../../../../types/exercise'
// Importamos los componentes que creamos
import { ExerciseForm } from '../../components/ExerciseForm'
import type { ExerciseFormValues }from '../../components/ExerciseForm'
import { ExerciseCardPreview } from '../../components/ExerciseCardPreview'
import { ArrowLeftIcon } from '../../../../../components/Icons'
import { Button } from '../../../../../components/Button/Button'

interface CrearEjercicioProps {
  onSaveExercise: (newExercise: Exercise) => void
  onCancel: () => void // Para volver atrás
}

// 1. Definimos el estado inicial vacío
const INITIAL_FORM_VALUES: ExerciseFormValues = {
  nombre: '',
  observacion: '',
  imagenUrl: '',
  grupoMuscular: 'pecho' as MuscleGroup, // Valor por defecto
  tipoEjercicio: 'fuerza' as ExerciseType, // Valor por defecto
}

export const CrearEjercicio: React.FC<CrearEjercicioProps> = ({
  onSaveExercise,
  onCancel,
}) => {
  // 2. El estado local que se actualizará en tiempo real
  const [formValues, setFormValues] = useState<ExerciseFormValues>(INITIAL_FORM_VALUES)
  const [errorNombre, setErrorNombre] = useState<string>('')

  // 3. Manejador de cambios (idéntico al de Edit)
  const handleFormChange = (field: keyof ExerciseFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    if (field === 'nombre' && errorNombre && value.trim()) {
      setErrorNombre('')
    }
  }

  // 4. Manejador de guardado
  const handleSubmit = () => {
    if (!formValues.nombre.trim()) {
      setErrorNombre('El nombre del ejercicio es obligatorio.')
      return
    }

    // Creamos el objeto Exercise completo con ID y fecha
    const newExercise: Exercise = {
      id: Date.now().toString(), // O el ID que genere tu backend
      createdAt: new Date().toISOString(),
      nombre: formValues.nombre.trim(),
      observacion: formValues.observacion.trim(),
      imagenUrl: formValues.imagenUrl.trim() || '/exercise-example.png',
      grupoMuscular: formValues.grupoMuscular,
      tipoEjercicio: formValues.tipoEjercicio,
    }

    onSaveExercise(newExercise)
    
    // Limpiamos el formulario después de guardar (opcional)
    setFormValues(INITIAL_FORM_VALUES)
  }

  // 5. Manejador para limpiar/cancelar
  const handleReset = () => {
    setFormValues(INITIAL_FORM_VALUES)
    setErrorNombre('')
  }

  return (
    <div className="search-page-container">
      {/* Cabecera de la pantalla */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <Button
          variante="secundario"
          className="btn-danger-outline"
          onClick={onCancel}
          icono={<ArrowLeftIcon size={18} />}
          style={{ borderColor: 'var(--border-muted)', color: 'var(--text-muted)' }}
        >
          Volver
        </Button>
      </div>

      {/* Layout de dos columnas (Formulario | Preview) */}
      <div className="main-layout" style={{ margin: 0, padding: 0 }}>
        
        {/* Columna Izquierda: Formulario Reutilizable */}
        <div className="form-column">
          <ExerciseForm
            currentValues={formValues}
            onFormChange={handleFormChange}
            onSubmit={handleSubmit}
            onCancel={handleReset} // En crear, cancelar limpia el form
            isEditing={false}
            errorNombre={errorNombre}
          />
        </div>

        {/* Columna Derecha: Preview en tiempo real */}
        <div className="preview-column">
          <ExerciseCardPreview
            nombre={formValues.nombre}
            observacion={formValues.observacion}
            imagenUrl={formValues.imagenUrl}
            grupoMuscular={formValues.grupoMuscular}
            tipoEjercicio={formValues.tipoEjercicio}
          />
        </div>
        
      </div>
    </div>
  )
}