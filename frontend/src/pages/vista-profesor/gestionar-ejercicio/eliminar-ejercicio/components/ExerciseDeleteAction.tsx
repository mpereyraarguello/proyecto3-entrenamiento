import React, { useState } from 'react'
import type { Exercise } from '../../../../../types/exercise'
import { Button } from '../../../../../components/Button/Button'
import { ConfirmDialog } from '../../../../../components/ConfirmDialog/ConfirmDialog'
import { TrashIcon } from '../../../../../components/Icons'

interface ExerciseDeleteActionProps {
  exercise: Exercise
  onConfirmDelete: (id: string) => void
  // Permite adaptar el botón visualmente según dónde se use
  variant?: 'icon' | 'text' | 'outline'
  className?: string
}

export const ExerciseDeleteAction: React.FC<ExerciseDeleteActionProps> = ({
  exercise,
  onConfirmDelete,
  variant = 'text',
  className = ''
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleConfirm = () => {
    onConfirmDelete(exercise.id)
    setIsDialogOpen(false)
  }

  return (
    <>
      {/* RENDERIZADO DEL BOTÓN SEGÚN LA VARIANTE */}
      {variant === 'icon' && (
        <Button
          type="button"
          variante="eliminar"
          className={className}
          onClick={() => setIsDialogOpen(true)}
          icono={<TrashIcon size={16} />}
          title="Eliminar ejercicio"
        />
      )}

      {variant === 'text' && (
        <Button
          type="button"
          variante="eliminar"
          className={className}
          onClick={() => setIsDialogOpen(true)}
          icono={<TrashIcon size={16} />}
        >
          Eliminar
        </Button>
      )}

      {variant === 'outline' && (
        <Button
          type="button"
          variante="secundario"
          className={`btn-danger-outline ${className}`} // Tu clase de CSS
          onClick={() => setIsDialogOpen(true)}
          icono={<TrashIcon size={16} />}
        >
          Eliminar
        </Button>
      )}

      {/* EL MODAL DE CONFIRMACIÓN (Genérico) */}
      <ConfirmDialog
        abierto={isDialogOpen}
        titulo="¿Eliminar el ejercicio?"
        mensaje={`¿Estás seguro de que deseas eliminar "${exercise.nombre}"? Esta acción no se puede deshacer.`}
        textoConfirmar="Eliminar"
        variante="eliminar"
        onConfirmar={handleConfirm}
        onCancelar={() => setIsDialogOpen(false)}
      />
    </>
  )
}