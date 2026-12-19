import { X } from 'lucide-react'
import { calculateTrainingMetrics } from '../utils/trainingMetrics'
import './WorkoutSummary.css'

export default function WorkoutSummary({
  exercises,
  duration,
  sessionRpe,
  onRpeChange,
  onClose,
  onSave
}) {
  const metrics = calculateTrainingMetrics(
    exercises,
    duration,
    sessionRpe
  )

  const formatNumber = value =>
    value === null
      ? '—'
      : value.toLocaleString('es-ES', {
          maximumFractionDigits: 1
        })

  const stats = [
    ['Duración', `${formatNumber(duration / 60)} min`],
    ['Ejercicios', metrics.totalExercises],
    ['Series completadas', metrics.totalSets],
    ['Repeticiones', metrics.totalReps],
    ['Volumen', `${formatNumber(metrics.totalVolume)} kg`],
    ['RPE medio', formatNumber(metrics.averageRpe)],
    ['RIR medio', formatNumber(metrics.averageRir)]
  ]

  return (
    <div className="summary-overlay">
      <div className="summary-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="summary-title"
      >
        <div className="summary-header">
          <h2 id="summary-title">Resumen.</h2>
          <button
            className="summary-close"
            onClick={onClose}
            aria-label="Cerrar resumen"
          >
            <X size={24} />
          </button>
        </div>

        <div className="summary-grid">
          {stats.map(([label, value]) => (
            <div className="summary-stat" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="summary-effort">
          <h3>Esfuerzo global de la sesión</h3>

          <p>¿Qué esfuerzo te ha supuesto el entrenamiento en conjunto?</p>

          <div className="summary-rpe-value">
            {sessionRpe === ''
              ? 'Sin valorar'
              : `${sessionRpe}/10`}
          </div>

          <div className="summary-rpe-options">
            {Array.from({ length: 11 }, (_, i) => (
              <button
                key={i}
                className={
                  sessionRpe !== '' &&
                  Number(sessionRpe) === i
                    ? 'selected'
                    : ''
                }
                aria-pressed={
                  sessionRpe !== '' &&
                  Number(sessionRpe) === i
                }
                onClick={() => onRpeChange(i)}
              >
                {i}
              </button>
            ))}
          </div>

          <div className="summary-rpe-labels">
            <span>Sin esfuerzo</span>
            <span>Máximo esfuerzo</span>
          </div>
        </div>

        <div className="summary-load">
          <span>Carga interna</span>
          <strong>
            {metrics.internalLoad === null
              ? '—'
              : `${formatNumber(metrics.internalLoad)} UA`}
          </strong>
        </div>

        <button
          className="summary-save"
          onClick={onSave}
        >
          Guardar entrenamiento
        </button>

        <button
          className="summary-continue"
          onClick={onClose}
        >
          Continuar entrenando
        </button>
      </div>
    </div>
  )
}