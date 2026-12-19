import { useState, useEffect, useCallback } from 'react'
import { Dumbbell, Plus, History, X, Clock } from 'lucide-react'
import ExerciseSelector from '../components/ExerciseSelector'
import './Workout.css'
import ExerciseSets from '../components/ExerciseSets'
import ConfirmDialog from '../components/ConfirmDialog' 
import { calculateTrainingMetrics } from '../utils/trainingMetrics'
import { getWorkoutHistory, saveWorkout } from '../data/workoutHistory'
import WorkoutSummary from '../components/WorkoutSummary'
export default function Workout() {
  const [exerciseToDelete, setExerciseToDelete] = useState(null)
  const [active, setActive] = useState(false)
  const [showSelector, setShowSelector] = useState(false)
  const [selectedExercises, setSelectedExercises] = useState([])
  const [startedAt, setStartedAt] = useState(null)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [pausedAt, setPausedAt] = useState(null)
  const [history, setHistory] = useState(getWorkoutHistory)
  const [showFinish, setShowFinish] = useState(false)
  const [sessionRpe, setSessionRpe] = useState('')
  const updateExerciseSets = useCallback((exerciseId, data) => {
    setSelectedExercises(previous =>
      previous.map(exercise =>
        exercise.instanceId === exerciseId
          ? { ...exercise, sets: data.sets, metric: data.metric }
          : exercise
      )
    )
  }, [])
  useEffect(() => {
    if (!active || startedAt === null || showFinish) return

    const timer = setInterval(() => {
      setElapsedTime(
        Math.floor((Date.now() - startedAt) / 1000)
      )
    }, 1000)

    return () => clearInterval(timer)
  }, [active, startedAt, showFinish])

  function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    return [hours, minutes, secs]
      .map(value => String(value).padStart(2, '0'))
      .join(':')
  }
    function startWorkout() {
    setStartedAt(Date.now())
    setElapsedTime(0)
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
function openFinishWorkout() {
  const metrics = calculateTrainingMetrics(
    selectedExercises,
    elapsedTime
  )

  if (metrics.totalSets === 0) {
    window.alert('Completa al menos una serie.')
    return
  }

  const now = Date.now()

  setElapsedTime(
    Math.floor((now - startedAt) / 1000)
  )

  setPausedAt(now)
  setSessionRpe('')
  setShowFinish(true)
}
function resumeWorkout() {
  if (pausedAt !== null) {
    setStartedAt(previous =>
      previous + (Date.now() - pausedAt)
    )
  }

  setPausedAt(null)
  setShowFinish(false)
}
function finishWorkout() {
  const duration = elapsedTime

  const exercises = selectedExercises
    .map(exercise => ({
      ...exercise,
      sets: (exercise.sets || []).filter(
        set => set.done
      )
    }))
    .filter(exercise => exercise.sets.length > 0)

  const metrics = calculateTrainingMetrics(
    exercises,
    duration,
    sessionRpe
  )

  try {
    const savedWorkout = saveWorkout({
      startedAt: new Date(startedAt).toISOString(),
      finishedAt: new Date().toISOString(),
      exercises,
      metrics
    })

    setHistory(previous => [
      savedWorkout,
      ...previous
    ])

    setShowFinish(false)
    setShowSelector(false)
    setActive(false)
    setSelectedExercises([])
    setStartedAt(null)
    setPausedAt(null)
    setElapsedTime(0)
    setSessionRpe('')
  } catch {
    window.alert(
      'No se ha podido guardar el entrenamiento.'
    )
  }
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

  <div className="workout-header-actions">
    <button
      className="workout-cancel"
      onClick={cancelWorkout}
    >
      Cancelar
    </button>

    <button
      className="workout-finish"
      onClick={openFinishWorkout}
    >
      Finalizar
    </button>
  </div>
</div>

          <div className="workout-timer">
  <Clock size={16} />
  <span>{formatTime(elapsedTime)}</span>
</div>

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

    <ExerciseSets
  exerciseId={exercise.instanceId}
  onChange={updateExerciseSets}
/>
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

            {history.length === 0 ? (
  <div className="workout-empty">
    <History size={28} />
    <p>Aún no tienes entrenamientos registrados.</p>
  </div>
) : (
  <div className="workout-history-list">
    {history.map(workout => (
      <div
        className="workout-history-card"
        key={workout.id}
      >
        <h3>Entrenamiento de fuerza</h3>

        <p>
          {new Date(workout.startedAt)
            .toLocaleDateString('es-ES', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
        </p>

        <div className="workout-history-stats">
          <div>
            <span>Duración</span>
            <strong>
              {formatTime(workout.metrics.durationSeconds)}
            </strong>
          </div>

          <div>
            <span>Volumen</span>
            <strong>
              {workout.metrics.totalVolume
                .toLocaleString('es-ES')} kg
            </strong>
          </div>

          <div>
            <span>Series</span>
            <strong>
              {workout.metrics.totalSets}
            </strong>
          </div>

          <div>
            <span>RPE medio</span>
            <strong>
              {workout.metrics.averageRpe
                ?.toFixed(1) ?? '—'}
            </strong>
          </div>

          <div>
            <span>RIR medio</span>
            <strong>
              {workout.metrics.averageRir
                ?.toFixed(1) ?? '—'}
            </strong>
          </div>

          <div>
            <span>Carga interna</span>
            <strong className="history-load">
              {workout.metrics.internalLoad == null
                ? '—'
                : `${Math.round(
                    workout.metrics.internalLoad
                  )} UA`}
            </strong>
          </div>
        </div>
      </div>
    ))}
  </div>
)}
</div>
        </>
      )}
{showFinish && (
  <WorkoutSummary
    exercises={selectedExercises}
    duration={elapsedTime}
    sessionRpe={sessionRpe}
    onRpeChange={setSessionRpe}
    onClose={resumeWorkout}
    onSave={finishWorkout}
  />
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