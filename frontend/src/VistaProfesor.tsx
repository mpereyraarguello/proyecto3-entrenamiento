import { useState } from "react"
import { ErrorMessage } from "./components/ErrorMessage/ErrorMessage"
import { SearchIcon, PlusIcon, EditIcon, DumbbellIcon, CheckIcon } from "./components/Icons"
import { LoadingSpinner } from "./components/LoadingSpinner/LoadingSpinner"
import { useExercises } from "./context/ExerciseContext"
import { DashboardProfesorPage } from "./pages/vista-profesor/dashboard/dashboardProfesor"
import { UserPlusIcon, UserEditIcon } from "./pages/vista-profesor/gestionar-alumno/components-comunes/Icons"
import CrearAlumnoPage from "./pages/vista-profesor/gestionar-alumno/crear-alumno/CrearAlumnoPage"
import ModificarAlumnoPage from "./pages/vista-profesor/gestionar-alumno/modificar-alumno/ModificarAlumnoPage"
import { ExerciseCardPreview } from "./pages/vista-profesor/gestionar-ejercicio/components/ExerciseCardPreview"
import type { ExerciseFormValues} from "./pages/vista-profesor/gestionar-ejercicio/components/ExerciseForm"
import { ExerciseForm } from "./pages/vista-profesor/gestionar-ejercicio/components/ExerciseForm"
import { ConsultarEjercicio } from "./pages/vista-profesor/gestionar-ejercicio/consultar-ejercicio/components/ExerciseConsult"
import { ExerciseEdit } from "./pages/vista-profesor/gestionar-ejercicio/editar-ejercicio/components/ExerciseEdit"
import { CrearPlanEntrenamientoPage } from "./pages/vista-profesor/gestionar-plan-entrenamiento/crear-plan-entrenamiento/CrearPlanEntrenamientoPage"
import { ConsultarPlanEntrenamiento } from './pages/vista-profesor/gestionar-plan-entrenamiento/consultar-plan-entrenamiento/ConsultarPlanEntrenamiento'
import type {  Exercise, GrupoMuscular, TipoEjercicio } from "./types/exercise"
import { ConsultarAlumnos } from "./pages/vista-profesor/gestionar-alumno/consultar-alumnos/ConsultarAlumnos"

type TabId =
  | 'dashboard'
  | 'consulta'
  | 'registro'
  | 'edicion'
  | 'crear-plan'
  | 'consultar-plan'
  | 'crear-alumno'
  | 'modificar-alumno'
  | 'consultar-alumnos'


const INITIAL_FORM_VALUES: ExerciseFormValues = {
  nombre: '',
  observacion: '',
  imagenUrl: '/exercise-example.png',
  grupoMuscular: 'piernas' as GrupoMuscular,
  tipoEjercicio: 'fuerza' as TipoEjercicio,
}

export default function VistaProfesor() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [errorNombre, setErrorNombre] = useState<string>('')
 
  const { 
    exercises, 
    cargando, 
    error, 
    recargar, 
    crearEjercicio, 
    actualizarEjercicio, 
    eliminarEjercicio 
  } = useExercises()


  const [formData, setFormData] = useState<ExerciseFormValues>(INITIAL_FORM_VALUES)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }

  const handleFormChange = (field: keyof ExerciseFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (field === 'nombre' && errorNombre && value.trim()) setErrorNombre('')
  }

  const handleResetRegisterForm = () => {
    setFormData(INITIAL_FORM_VALUES)
    setErrorNombre('')
  }

  const handleCreateSubmit = async () => {
    if (!formData.nombre.trim()) {
      setErrorNombre('El nombre del ejercicio es obligatorio.')
      return
    }
    
    try {
      await crearEjercicio(formData)
      showToast(`¡Ejercicio "${formData.nombre}" registrado exitosamente!`)
      handleResetRegisterForm() // <-- Usamos la función limpia
      setActiveTab('consulta')
    } catch (err) {
      showToast('Error al registrar el ejercicio')
    }
  }

  const handleUpdateExercise = async (updatedExercise: Exercise) => {
    try {
      await actualizarEjercicio(updatedExercise.id, updatedExercise)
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
  }

  const handleCancelEdit = () => {
    setEditingExercise(null)
    setActiveTab('consulta')
  }

  const handleDelete = async (id: string) => {
    await eliminarEjercicio(id)
    if (editingExercise?.id === id) {
      setEditingExercise(null)
      setActiveTab('consulta')
    }
    showToast('Ejercicio eliminado correctamente')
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
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <span className="brand-badge">Grupo 12</span>
            <h1 className="brand-title font-colvetica">
              Tejo <span>gym</span>
            </h1>
          </div>

          <nav className="header-nav">
            <button type="button" className={`nav-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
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
              onClick={() => { 
                setEditingExercise(null)
                handleResetRegisterForm() 
                setActiveTab('registro') 
              }}
            >
              <PlusIcon size={18} /> Registrar Ejercicio
            </button>

            <button type="button" className={`nav-tab-btn ${activeTab === 'crear-alumno' ? 'active' : ''}`} onClick={() => setActiveTab('crear-alumno')}>
              <UserPlusIcon size={18} /> Registrar Alumno
            </button>

            <button type="button" className={`nav-tab-btn ${activeTab === 'modificar-alumno' ? 'active' : ''}`} onClick={() => setActiveTab('modificar-alumno')}>
              <UserEditIcon size={18} /> Modificar Alumno
            </button>

            {editingExercise && (
              <button type="button" className={`nav-tab-btn ${activeTab === 'edicion' ? 'active' : ''}`} onClick={() => setActiveTab('edicion')} style={{ borderColor: 'var(--neon-green)' }}>
                <EditIcon size={16} /> Editar ({editingExercise.nombre.slice(0, 15)}...)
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
      {activeTab === 'consultar-plan' && <ConsultarPlanEntrenamiento />}
      {activeTab === 'consulta' && (
        <ConsultarEjercicio
          exercises={exercises}
          onDeleteExercise={handleDelete} 
          onSelectForEdit={handleStartEdit}
          onNavigateToRegister={handleNavigateToRegister}
        />
      )}

      {activeTab === 'edicion' && editingExercise && (
        <ExerciseEdit
          exercise={editingExercise}
          onUpdateExercise={handleUpdateExercise}
          onCancel={handleCancelEdit}
          onDelete={handleDelete} 
        />
      )}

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
              <div style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '10px', background: 'rgba(0, 255, 0, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--neon-green)', flexShrink: 0 }}>
                  <DumbbellIcon size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total de Ejercicios</div>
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
      {activeTab === 'consultar-alumnos' && <ConsultarAlumnos />}

      {toastMessage && (
        <div className="toast-notification">
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--neon-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000000' }}>
            <CheckIcon size={16} />
          </div>
          <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
