export function calculateTrainingMetrics(
  exercises,
  durationSeconds,
  sessionRpe = null
) {
  let totalSets = 0
  let totalReps = 0
  let totalVolume = 0
  let effortSum = 0
  let effortCount = 0

  const muscleGroups = {}

  exercises.forEach(exercise => {
    const sets = exercise.sets || []

    sets.forEach(set => {
      if (!set.done) return

      totalSets++

      const kg = Math.max(0, Number(set.kg) || 0)
      const reps = Math.max(0, Number(set.reps) || 0)
      const volume = kg * reps

      totalReps += reps
      totalVolume += volume

      const muscle = exercise.muscle || 'Otros'

      if (!muscleGroups[muscle]) {
        muscleGroups[muscle] = {
          sets: 0,
          reps: 0,
          volume: 0
        }
      }

      muscleGroups[muscle].sets++
      muscleGroups[muscle].reps += reps
      muscleGroups[muscle].volume += volume

      if (
        set.effort === '' ||
        set.effort == null
      ) return

      const effort = Number(set.effort)

      if (!Number.isFinite(effort)) return

      const rpe = exercise.metric === 'RIR'
        ? 10 - effort
        : effort

      if (rpe < 5 || rpe > 10) return

      effortSum += rpe
      effortCount++
    })
  })

  const averageRpe = effortCount > 0
    ? effortSum / effortCount
    : null

  const averageRir = averageRpe !== null
    ? 10 - averageRpe
    : null

  const durationMinutes = durationSeconds / 60

  const internalLoad =
    sessionRpe !== null &&
    sessionRpe !== '' &&
    Number.isFinite(Number(sessionRpe)) &&
    Number(sessionRpe) >= 0 &&
    Number(sessionRpe) <= 10
      ? durationMinutes * Number(sessionRpe)
      : null

  return {
    totalExercises: exercises.filter(exercise =>
      exercise.sets?.some(set => set.done)
    ).length,
    totalSets,
    totalReps,
    totalVolume,
    averageRpe,
    averageRir,
    effortCount,
    durationSeconds,
    sessionRpe,
    internalLoad,
    muscleGroups
  }
}