import { useState } from 'react'
import { Dumbbell, Plus, History, X } from 'lucide-react'
import ExerciseSelector from '../components/ExerciseSelector'
import './Workout.css'
import ExerciseSets from '../components/ExerciseSets'
import ConfirmDialog from '../components/ConfirmDialog'
export default function Workout() {
  const [exerciseToDelete, setExerciseToDelete] = useState(null)
  const [active, setActive] = useState(false)
  const [showSelector, setShowSelector] = useState(false)
  const [selectedExercises, setSelectedExercises] = useState([])

  function startWorkout() {
    setSelectedExercises([])
    setActive(true)
    setShowSelector(true)
  }

  function addExercise(exercise) {
    setSelectedExercises(previous => [
      ...previous,
      { ...exercise, instanceId: crypto.randomUUID() }
    ])
    setShowSelector(false)
  }

  function removeExercise(instanceId) {
    setSelectedExercises(previous =>
      previous.filter(e => e.instanceId !== instanceId)
    )
  }

  function cancelWorkout() {
    if (window.confirm('¿Quieres cancelar el entrenamiento?')) {
      setActive(false)
      setSelectedExercises([])
      setShowSelector(false)
    }
  }

  return (
    <section className="workout-page">
      {active ? (
        <>
          <div className="active-workout-header">
            <h1>Entrenamiento.</h1>
            <button
              className="workout-cancel"
              onClick={cancelWorkout}
            >
              Cancelar
            </button>
          </div>

          <p className="workout-subtitle">
            Entrenamiento en curso
          </p>

          {selectedExercises.map(exercise => (
  <div
    className="active-exercise"
    key={exercise.instanceId}
  >
    <div className="active-exercise-header">
      <Dumbbell size={24} />

      <div className="active-exercise-info">
        <h3>{exercise.name}</h3>
        <p>
          {exercise.muscle} · {exercise.equipment}
        </p>
      </div>

      <button
        className="remove-exercise"
        aria-label="Eliminar ejercicio"
        onClick={() =>
  setExerciseToDelete(exercise.instanceId)
}
      >
        <X size={20} />
      </button>
    </div>

    <ExerciseSets />
  </div>
))}


          

          <button
            className="workout-add"
            onClick={() => setShowSelector(true)}
          >
            <Plus size={20} />
            Añadir ejercicio
          </button>
        </>
      ) : (
        <>
          <h1>Entrenamientos.</h1>

          <p className="workout-subtitle">
            Cada repetición cuenta.
          </p>

          <div className="workout-card">
            <Dumbbell size={28} />
            <h2>Entrenamiento rápido</h2>
            <p>Comienza un entrenamiento desde cero.</p>

            <button
              className="workout-button"
              onClick={startWorkout}
            >
              Iniciar entrenamiento
            </button>
          </div>

          <div className="workout-section">
            <h2>Mis rutinas</h2>

            <button className="workout-add">
              <Plus size={20} />
              Nueva rutina
            </button>
          </div>

          <div className="workout-section">
            <h2>Historial</h2>

            <div className="workout-empty">
              <History size={28} />
              <p>Aún no tienes entrenamientos registrados.</p>
            </div>
          </div>
        </>
      )}

      {showSelector && (
        <ExerciseSelector
          onClose={() => setShowSelector(false)}
          onSelect={addExercise}
        />
      )}
      
      {exerciseToDelete !== null && (
  <ConfirmDialog
    title="¿Eliminar ejercicio?"
    message="Se eliminará el ejercicio y todas sus series registradas. Esta acción no se puede deshacer."
    onCancel={() => setExerciseToDelete(null)}
    onConfirm={() => {
      removeExercise(exerciseToDelete)
      setExerciseToDelete(null)
    }}
  />
)}
    </section>
  )
}