import React, { useState } from 'react'

// Importamos los componentes que creamos
import { ExerciseForm } from '../../components/ExerciseForm'
import type { ExerciseFormValues }from '../../components/ExerciseForm'
import { ExerciseCardPreview } from '../../components/ExerciseCardPreview'
import { ArrowLeftIcon } from '../../../../../components/Icons'
import { Button } from '../../../../../components/Button/Button'
import type { Exercise, GrupoMuscular, TipoEjercicio } from '../../../../../types/exercise'
import { ApiError } from '../../../../../api/ApiError'
import { BusinessRuleAlert } from '../../../../../components/BusinessRuleAlert/businessRuleAlert'
import { useReglaDeNegocio } from '../../../../../hooks/useReglaDeNegocio'

interface CrearEjercicioProps {
  onSaveExercise: (newExercise: Exercise) => void | Promise<void>
  onCancel: () => void // Para volver atrás
}

// Definimos el estado inicial vacío
const INITIAL_FORM_VALUES: ExerciseFormValues = {
  nombre: '',
  observacion: '',
  imagenUrl: '',
  grupoMuscular: 'pecho' as GrupoMuscular, // Valor por defecto
  tipoEjercicio: 'fuerza' as TipoEjercicio, // Valor por defecto
}

export const CrearEjercicio: React.FC<CrearEjercicioProps> = ({
  onSaveExercise,
  onCancel,
}) => {
  // El estado local que se actualizará en tiempo real
  const [formValues, setFormValues] = useState<ExerciseFormValues>(INITIAL_FORM_VALUES)
  const [errorNombre, setErrorNombre] = useState<string>('')
  const { regla, manejar, limpiar } = useReglaDeNegocio()

  // Manejador de cambios 
  const handleFormChange = (field: keyof ExerciseFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    if (field === 'nombre' && errorNombre && value.trim()) {
      setErrorNombre('')
    }
      if (regla) limpiar() 
  }

  // Guardado
  const handleSubmit = async() => {
    if (!formValues.nombre.trim()) {
      setErrorNombre('El nombre del ejercicio es obligatorio.')
      return
    }
    limpiar()

    // Creamos el objeto Exercise completo con ID y fecha
    const newExercise: Exercise = {
      id: Date.now().toString(), 
      createdAt: new Date().toISOString(),
      nombre: formValues.nombre.trim(),
      observacion: formValues.observacion.trim(),
      imagenUrl: formValues.imagenUrl.trim(),
      grupoMuscular: formValues.grupoMuscular,
      tipoEjercicio: formValues.tipoEjercicio,
    }

    try {
      await onSaveExercise(newExercise)
      setFormValues(INITIAL_FORM_VALUES) 
    } catch (error) {
        if (error instanceof ApiError && error.tipo === 'EjercicioYaExisteException') { 
        setErrorNombre('Ya existe un ejercicio con ese nombre.') 
        manejar(error) 
        return
  }
      if  (!manejar(error)) throw error
    }
  }

  const handleReset = () => {
    setFormValues(INITIAL_FORM_VALUES)
    setErrorNombre('')
    limpiar()
  }

  return (
    <div className="search-page-container">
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

        {regla && (
          <BusinessRuleAlert
            modal
            titulo={
              regla.tipo === 'EjercicioYaExisteException'
                ? 'Ejercicio duplicado'
                : 'No se pudo crear el ejercicio'
            }
            mensaje={regla.message}
            onCerrar={limpiar}
          />
        )}
      </div>

      {/* Layout de dos columnas (Formulario | Preview) */}
      <div className="main-layout" style={{ margin: 0, padding: 0 }}>
        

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