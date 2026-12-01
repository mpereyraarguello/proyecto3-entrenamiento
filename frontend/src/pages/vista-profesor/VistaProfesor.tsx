import { useState } from 'react'
import type { Exercise } from '../../types/exercise'
import { GrupoMuscular, TipoEjercicio } from '../../types/exercise'
import { useExercises } from '../../context/ExerciseContext'
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { ExerciseForm } from './gestionar-ejercicio/components/ExerciseForm'
import type { ExerciseFormValues } from './gestionar-ejercicio/components/ExerciseForm'
import { ExerciseEdit } from './gestionar-ejercicio/editar-ejercicio/components/ExerciseEdit'
import { ExerciseCardPreview } from './gestionar-ejercicio/components/ExerciseCardPreview'
import { DashboardProfesorPage } from './dashboard/dashboardProfesor'
import { CrearPlanEntrenamientoPage } from './gestionar-plan-entrenamiento/crear-plan-entrenamiento/CrearPlanEntrenamientoPage'
import { CrearAlumnoPage } from './gestionar-alumno/crear-alumno/CrearAlumnoPage'
import { ModificarAlumnoPage } from './gestionar-alumno/modificar-alumno/ModificarAlumnoPage'
import { CheckIcon, DumbbellIcon, PlusIcon, SearchIcon, EditIcon } from '../../components/Icons'
import { UserPlusIcon, UserEditIcon } from './gestionar-alumno/components-comunes/Icons'
import { ConsultarEjercicio } from './gestionar-ejercicio/consultar-ejercicio/components/ExerciseConsult'

type TabId =
  | 'dashboard'
  | 'consulta'
  | 'registro'
  | 'edicion'
  | 'crear-plan'
  | 'crear-alumno'
  | 'modificar-alumno'

const INITIAL_FORM_VALUES: ExerciseFormValues = {
  nombre: '',
  observacion: '',
  imagenUrl: '/exercise-example.png',
  grupoMuscular: GrupoMuscular.TREN_INFERIOR,
  tipoEjercicio: TipoEjercicio.FUERZA,
}

export default function VistaProfesor() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null)
  
  const [formData, setFormData] = useState<ExerciseFormValues>(INITIAL_FORM_VALUES)
  const [errorNombre, setErrorNombre] = useState<string>('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)


  const { 
    exercises, 
    cargando, 
    error, 
    recargar, 
    crearEjercicio, 
    actualizarEjercicio, 
    eliminarEjercicio 
  } = useExercises()

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }

  const handleFormChange = (field: keyof ExerciseFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (field === 'nombre' && errorNombre && value.trim()) {
      setErrorNombre('')
    }
  }

  const handleCreateSubmit = async () => {
    if (!formData.nombre.trim()) {
      setErrorNombre('El nombre del ejercicio es obligatorio.')
      return
    }
    
    try {
      await crearEjercicio(formData) // Llama al backend
      showToast(`¡Ejercicio "${formData.nombre}" registrado exitosamente!`)
      handleResetRegisterForm()
      setActiveTab('consulta')
    } catch (err) {
      showToast('Error al registrar el ejercicio')
    }
  }

  const handleUpdateExercise = async (updatedExercise: Exercise) => {
    try {
      await actualizarEjercicio(updatedExercise.id, updatedExercise) // Llama al backend
      showToast(`¡Ejercicio "${updatedExercise.nombre}" actualizado con éxito!`)
      setEditingExercise(null)
      setActiveTab('consulta')
    } catch (err) {
      showToast('Error al actualizar el ejercicio')
    }
  }

  const handleStartEdit = (exercise: Exercise) => {
    setEditingExercise(exercise)
    setActiveTab('edicion')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingExercise(null)
    setActiveTab('consulta')
  }

  const handleDeleteExercise = async (id: string) => {
    try {
      const toDelete = exercises.find((e) => e.id === id)
      
      await eliminarEjercicio(id) // Llama al backend
      
      if (editingExercise?.id === id) {
        setEditingExercise(null)
        setActiveTab('consulta')
      }
      
      if (toDelete) showToast(`Ejercicio "${toDelete.nombre}" eliminado.`)
    } catch (err) {
      showToast('Error al eliminar el ejercicio')
    }
  }

  const handleResetRegisterForm = () => {
    setFormData(INITIAL_FORM_VALUES)
    setErrorNombre('')
  }

  const handleNavigateToRegister = (initialName?: string) => {
    if (initialName?.trim()) {
      setFormData((prev) => ({ ...prev, nombre: initialName.trim() }))
    }
    setEditingExercise(null)
    setActiveTab('registro')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (cargando) return <LoadingSpinner mensaje="Cargando ejercicios..." />
  if (error) return <ErrorMessage mensaje={error} onReintentar={recargar} />

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <span className="brand-badge">Grupo 12</span>
            <h1 className="brand-title font-colvetica">
              Tejo <span>gym</span>
            </h1>
          </div>

          <nav className="header-nav">
            <button
              type="button"
              className={`nav-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </button>

            <button
              type="button"
              className={`nav-tab-btn ${activeTab === 'consulta' ? 'active' : ''}`}
              onClick={() => setActiveTab('consulta')}
            >
              <SearchIcon size={18} />
              Consultar Ejercicios
            </button>

            <button
              type="button"
              className={`nav-tab-btn ${activeTab === 'registro' ? 'active' : ''}`}
              onClick={() => { setEditingExercise(null); handleResetRegisterForm(); setActiveTab('registro') }}
            >
              <PlusIcon size={18} />
              Registrar Ejercicio
            </button>

            <button
              type="button"
              className={`nav-tab-btn ${activeTab === 'crear-alumno' ? 'active' : ''}`}
              onClick={() => setActiveTab('crear-alumno')}
            >
              <UserPlusIcon size={18} />
              Registrar Alumno
            </button>

            <button
              type="button"
              className={`nav-tab-btn ${activeTab === 'modificar-alumno' ? 'active' : ''}`}
              onClick={() => setActiveTab('modificar-alumno')}
            >
              <UserEditIcon size={18} />
              Modificar Alumno
            </button>

            {editingExercise && (
              <button
                type="button"
                className={`nav-tab-btn ${activeTab === 'edicion' ? 'active' : ''}`}
                onClick={() => setActiveTab('edicion')}
                style={{ borderColor: 'var(--neon-green)' }}
              >
                <EditIcon size={16} />
                Editar ({editingExercise.nombre.slice(0, 15)}...)
              </button>
            )}
          </nav>
        </div>
      </header>

      {activeTab === 'dashboard' && (
        <DashboardProfesorPage
          onNavigateToRegister={() => handleNavigateToRegister()}
          onNavigateToConsulta={() => setActiveTab('consulta')}
          onNavigateToCrearPlan={() => setActiveTab('crear-plan')}
        />
      )}
      {activeTab === 'crear-plan' && <CrearPlanEntrenamientoPage />}

      {/* VISTA 1: CONSULTA Y BÚSQUEDA DE EJERCICIOS */}
      {activeTab === 'consulta' && (
        <ConsultarEjercicio
          exercises={exercises}
          onDeleteExercise={handleDeleteExercise}
          onSelectForEdit={handleStartEdit}
          onNavigateToRegister={handleNavigateToRegister}
        />
      )}

      {/* VISTA: Editar Ejercicio */}
      {activeTab === 'edicion' && editingExercise && (
        <ExerciseEdit
          exercise={editingExercise}
          onUpdateExercise={handleUpdateExercise}
          onCancel={handleCancelEdit}
          onDelete={handleDeleteExercise}
        />
      )}

      {/* VISTA: Registrar Ejercicio */}
      {activeTab === 'registro' && (
        <>
          <main className="main-layout">
            <div className="form-column">
              <ExerciseForm
                currentValues={formData}
                onFormChange={handleFormChange}
                onSubmit={handleCreateSubmit}
                onCancel={handleResetRegisterForm}
                isEditing={false}
                errorNombre={errorNombre}
              />
            </div>
            <div className="preview-column">
              <ExerciseCardPreview
                nombre={formData.nombre}
                observacion={formData.observacion}
                imagenUrl={formData.imagenUrl}
                grupoMuscular={formData.grupoMuscular}
                tipoEjercicio={formData.tipoEjercicio}
              />
              <div
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '16px',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    width: '45px', height: '45px', borderRadius: '10px',
                    background: 'rgba(0, 255, 0, 0.12)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    color: 'var(--neon-green)', flexShrink: 0,
                  }}
                >
                  <DumbbellIcon size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Total de Ejercicios
                  </div>
                  <div className="font-colvetica" style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>
                    {exercises.length} <span style={{ fontSize: '0.9rem', color: 'var(--neon-green)' }}>registrados</span>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </>
      )}

      {activeTab === 'crear-alumno' && <CrearAlumnoPage />}

      {activeTab === 'modificar-alumno' && <ModificarAlumnoPage />}


      {toastMessage && (
        <div className="toast-notification">
          <div
            style={{
              width: '24px', height: '24px', borderRadius: '50%',
              backgroundColor: 'var(--neon-green)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: '#000000',
            }}
          >
            <CheckIcon size={16} />
          </div>
          <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}