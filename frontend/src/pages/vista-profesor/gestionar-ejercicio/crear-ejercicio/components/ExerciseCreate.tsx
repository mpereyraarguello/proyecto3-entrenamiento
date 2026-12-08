import React, { useState } from 'react'

import { ExerciseForm } from '../../components/ExerciseForm'
import type { ExerciseFormValues } from '../../components/ExerciseForm'
import { ExerciseCardPreview } from '../../components/ExerciseCardPreview'
import { ArrowLeftIcon } from '../../../../../components/Icons'
import { Button } from '../../../../../components/Button/Button'
import type { Exercise, GrupoMuscular, TipoEjercicio } from '../../../../../types/exercise'
import { BusinessRuleAlert } from '../../../../../components/BusinessRuleAlert/businessRuleAlert'
import { useReglaDeNegocio } from '../../../../../hooks/useReglaDeNegocio'

interface CrearEjercicioProps {
  onSaveExercise: (newExercise: Exercise) => void | Promise<void>
  onCancel: () => void
  initialNombre?: string
}

const INITIAL_FORM_VALUES: ExerciseFormValues = {
  nombre: '',
  observacion: '',
  imagenUrl: '',
  grupoMuscular: [] as GrupoMuscular[],
  tipoEjercicio: 'fuerza' as TipoEjercicio,
}

export const CrearEjercicio: React.FC<CrearEjercicioProps> = ({
  onSaveExercise,
  onCancel,
  initialNombre,
}) => {
  const [formValues, setFormValues] = useState<ExerciseFormValues>({
    ...INITIAL_FORM_VALUES,
    nombre: initialNombre ?? '',
  })
  const [errorNombre, setErrorNombre] = useState('')
  const [errorTipoEjercicio, setErrorTipoEjercicio] = useState('')
  const [errorGrupoMuscular, setErrorGrupoMuscular] = useState('')
  const { regla, manejar, limpiar } = useReglaDeNegocio()

  const handleFormChange = (field: keyof ExerciseFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
    if (field === 'nombre' && errorNombre && value.trim()) setErrorNombre('')
    if (field === 'tipoEjercicio' && errorTipoEjercicio && value.trim()) setErrorTipoEjercicio('')
    if (regla) limpiar()
  }

  const handleToggleGrupoMuscular = (grupo: GrupoMuscular) => {
    setFormValues((prev) => {
      const yaEsta = prev.grupoMuscular.includes(grupo)
      return {
        ...prev,
        grupoMuscular: yaEsta
          ? prev.grupoMuscular.filter((g) => g !== grupo)
          : [...prev.grupoMuscular, grupo],
      }
    })
    if (errorGrupoMuscular) setErrorGrupoMuscular('')
    if (regla) limpiar()
  }

  const handleSubmit = async () => {
    if (!formValues.nombre.trim()) {
      setErrorNombre('El nombre del ejercicio es obligatorio.')
      return
    }
    if (!formValues.tipoEjercicio) {
      setErrorTipoEjercicio('Tenés que seleccionar un tipo de ejercicio.')
      return
    }
    if (formValues.grupoMuscular.length === 0) {
      setErrorGrupoMuscular('Seleccioná al menos un grupo muscular.')
      return
    }
    limpiar()

    const newExercise: Exercise = {
      id: 0, 
      createdAt: new Date().toISOString(),
      nombre: formValues.nombre.trim(),
      observacion: formValues.observacion.trim(),
      imagenUrl: formValues.imagenUrl.trim(),
      grupoMuscular: formValues.grupoMuscular,
      tipoEjercicio: formValues.tipoEjercicio,
    }

    try {
      await onSaveExercise(newExercise)
      handleReset()
    } catch (err) {
      if (manejar(err)) return
      setErrorNombre('No se pudo crear el ejercicio. Intentá de nuevo.')
    }
  }

  const handleReset = () => {
    setFormValues({ ...INITIAL_FORM_VALUES, nombre: initialNombre ?? '' })
    setErrorNombre('')
    setErrorTipoEjercicio('')
    setErrorGrupoMuscular('')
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
      </div>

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

      <div className="main-layout" style={{ margin: 0, padding: 0 }}>
        <div className="form-column">
          <ExerciseForm
            currentValues={formValues}
            onFormChange={handleFormChange}
            onToggleGrupoMuscular={handleToggleGrupoMuscular}
            onSubmit={handleSubmit}
            onCancel={handleReset}
            isEditing={false}
            errorNombre={errorNombre}
            errorTipoEjercicio={errorTipoEjercicio}
            errorGrupoMuscular={errorGrupoMuscular}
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