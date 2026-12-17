import { useState } from 'react'
import { Search, X, Plus, Dumbbell } from 'lucide-react'
import { exercises } from '../data/exercises'
import './ExerciseSelector.css'

export default function ExerciseSelector({ onClose, onSelect }) {
  const [search, setSearch] = useState('')
  const [muscle, setMuscle] = useState('Todos')
  const [equipment, setEquipment] = useState('Todos')

  const muscles = [...new Set(exercises.map(e => e.muscle))]
  const equipments = [...new Set(exercises.map(e => e.equipment))]

  const normalize = text =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  const filtered = exercises.filter(e =>
    normalize(e.name).includes(normalize(search)) &&
    (muscle === 'Todos' || e.muscle === muscle) &&
    (equipment === 'Todos' || e.equipment === equipment)
  )

  return (
    <div className="exercise-overlay">
      <section className="exercise-selector">
        <div className="exercise-header">
          <h2>Añadir ejercicio</h2>
          <button onClick={onClose} aria-label="Cerrar">
            <X size={24} />
          </button>
        </div>

        <div className="exercise-search">
          <Search size={20} />
          <input
            placeholder="Buscar ejercicio..."
            aria-label="Buscar ejercicio"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="exercise-filters">
          <select
            aria-label="Grupo muscular"
            value={muscle}
            onChange={e => setMuscle(e.target.value)}
          >
            <option value="Todos">Todos los músculos</option>
            {muscles.map(m => (
              <option key={m}>{m}</option>
            ))}
          </select>

          <select
            aria-label="Equipamiento"
            value={equipment}
            onChange={e => setEquipment(e.target.value)}
          >
            <option value="Todos">Todo el equipamiento</option>
            {equipments.map(e => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </div>

        <p className="exercise-count">
          {filtered.length} ejercicios
        </p>

        <div className="exercise-list">
          {filtered.map(exercise => (
            <button
              className="exercise-item"
              key={exercise.id}
              onClick={() => onSelect(exercise)}
            >
              <div className="exercise-thumbnail">
                <Dumbbell size={24} />
              </div>

              <div className="exercise-info">
                <strong>{exercise.name}</strong>
                <span>
                  {exercise.muscle} · {exercise.equipment}
                </span>
              </div>

              <Plus size={22} />
            </button>
          ))}

          {filtered.length === 0 && (
            <p>No se encontraron ejercicios.</p>
          )}
        </div>
      </section>
    </div>
  )
}