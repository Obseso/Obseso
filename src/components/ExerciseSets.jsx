import { useState, useEffect } from 'react'
import { Plus, Check, X } from 'lucide-react'
import './ExerciseSets.css'
import ConfirmDialog from './ConfirmDialog'
export default function ExerciseSets({ exerciseId, onChange }) {
  const [setToDelete, setSetToDelete] = useState(null)
  const [metric, setMetric] = useState('RIR')

  const [sets, setSets] = useState([
    { id: 1, kg: '', reps: '', effort: '', done: false }
  ])
    useEffect(() => {
    onChange?.(exerciseId, { sets, metric })
  }, [exerciseId, sets, metric, onChange])
  function addSet() {
    setSets(previous => [
      ...previous,
      {
        id: crypto.randomUUID(),
        kg: previous.at(-1)?.kg || '',
        reps: previous.at(-1)?.reps || '',
        effort: '',
        done: false
      }
    ])
  }

  function updateSet(id, field, value) {
    setSets(previous =>
      previous.map(set =>
        set.id === id
          ? { ...set, [field]: value }
          : set
      )
    )
  }

  function removeSet(id) {
    setSets(previous =>
      previous.filter(set => set.id !== id)
    )
  }

  function changeMetric(value) {
    if (value === metric) return

    setSets(previous =>
      previous.map(set => ({
        ...set,
        effort: set.effort === ''
          ? ''
          : String(10 - Number(set.effort))
      }))
    )

    setMetric(value)
  }

  return (
    <div className="exercise-sets">
      <div className="sets-toolbar">
        <span>Esfuerzo</span>

        <div className="effort-switch">
          <button
            className={metric === 'RIR' ? 'selected' : ''}
            onClick={() => changeMetric('RIR')}
          >
            RIR
          </button>

          <button
            className={metric === 'RPE' ? 'selected' : ''}
            onClick={() => changeMetric('RPE')}
          >
            RPE
          </button>
        </div>
      </div>

      <div className="sets-table">
        <div className="sets-row sets-heading">
          <span>Serie</span>
          <span>Anterior</span>
          <span>kg</span>
          <span>Reps</span>
          <span>{metric}</span>
          <Check size={18} />
          <span></span>
        </div>

        {sets.map((set, index) => (
          <div
            key={set.id}
            className={`sets-row ${set.done ? 'completed' : ''}`}
          >
            <span>{index + 1}</span>

            <span className="previous-set">—</span>

            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.5"
              placeholder="0"
              aria-label="Peso"
              value={set.kg}
              onChange={e =>
                updateSet(set.id, 'kg', e.target.value)
              }
            />

            <input
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              placeholder="0"
              aria-label="Repeticiones"
              value={set.reps}
              onChange={e =>
                updateSet(set.id, 'reps', e.target.value)
              }
            />

            <select
              aria-label={metric}
              value={set.effort}
              onChange={e =>
                updateSet(set.id, 'effort', e.target.value)
              }
            >
              <option value="">—</option>

              {Array.from({ length: 11 }, (_, i) => i)
                .filter(i => metric === 'RIR' ? i <= 5 : i >= 5)
                .map(i => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
            </select>

            <button
              className={`set-check ${set.done ? 'checked' : ''}`}
              aria-label="Completar serie"
              onClick={() =>
                updateSet(set.id, 'done', !set.done)
              }
            >
              <Check size={18} />
            </button>

            <button
              className="set-remove"
              aria-label="Eliminar serie"
              onClick={() => setSetToDelete(set.id)}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      <button className="add-set-button" onClick={addSet}>
        <Plus size={18} />
        Añadir serie
      </button>
      
      {setToDelete !== null && (
  <ConfirmDialog
    title="¿Eliminar serie?"
    message="Se perderán los datos registrados en esta serie. Esta acción no se puede deshacer."
    onCancel={() => setSetToDelete(null)}
    onConfirm={() => {
      removeSet(setToDelete)
      setSetToDelete(null)
    }}
  />
)}
    </div>
  )
}