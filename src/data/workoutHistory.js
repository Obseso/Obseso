const STORAGE_KEY = 'obseso_workout_history'

export function getWorkoutHistory() {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (!stored) return []

  const history = JSON.parse(stored)

  if (!Array.isArray(history)) {
    throw new Error('Historial no válido')
  }

  return history
}

export function saveWorkout(workout) {
  const history = getWorkoutHistory()

  const newWorkout = {
    ...workout,
    id: crypto.randomUUID(),
    savedAt: new Date().toISOString()
  }

  const updatedHistory = [
    newWorkout,
    ...history
  ]

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  )

  return newWorkout
}

export function deleteWorkout(id) {
  const history = getWorkoutHistory()

  const updatedHistory = history.filter(
    workout => workout.id !== id
  )

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory)
  )

  return updatedHistory
}

export function getWorkoutById(id) {
  return getWorkoutHistory().find(
    workout => workout.id === id
  ) || null
}