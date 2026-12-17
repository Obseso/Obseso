import { useState } from 'react'
import {
  House,
  Dumbbell,
  Utensils,
  Scale,
  CalendarDays,
  Settings,
  ChevronRight
} from 'lucide-react'
import './App.css'
import Workout from './pages/Workout'
const tabs = [
  { name: 'Inicio', icon: House },
  { name: 'Entreno', icon: Dumbbell },
  { name: 'Nutrición', icon: Utensils },
  { name: 'Peso', icon: Scale },
  { name: 'Plan', icon: CalendarDays }
]

function App() {
  const [page, setPage] = useState('Inicio')

  const date = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })

  return (
    <div className="app">
      <header className="header">
       <img
  className="brand-logo"
  src="/logo-obseso.PNG"
  alt="obseso"
/>
        <button
          className="icon-button"
          aria-label="Ajustes"
          onClick={() => setPage('Ajustes')}
        >
          <Settings size={22} />
        </button>
      </header>

      <main className="content">
        {page === 'Inicio' ? (
          <>
            <p className="eyebrow">{date}</p>
            <h1>Tu progreso.</h1>

            <div className="dashboard">
              <section className="card nutrition">
                <div className="card-heading">
                  <Utensils size={18} />
                  NUTRICIÓN
                </div>

                <div className="nutrition-body">
                  <div className="calorie-ring">
                    <strong>0</strong>
                    <span>kcal</span>
                  </div>

                  <div className="macros">
                    {['Proteínas', 'Carbohidratos', 'Grasas'].map(
                      macro => (
                        <div className="macro" key={macro}>
                          <div className="macro-label">
                            <span>{macro}</span>
                            <span>0 g</span>
                          </div>
                          <div className="progress-track" />
                        </div>
                      )
                    )}
                  </div>
                </div>

                <button
                  className="text-button"
                  onClick={() => setPage('Nutrición')}
                >
                  Registrar alimentos
                  <ChevronRight size={16} />
                </button>
              </section>

              <section className="card workout">
                <div className="card-heading">
                  <Dumbbell size={18} />
                  ENTRENAMIENTO
                </div>
                <h2>Tu próximo entreno</h2>
                <p>Comienza a registrar tu progreso.</p>
                <button
                  className="primary-button"
                  onClick={() => setPage('Entreno')}
                >
                  Iniciar entrenamiento
                </button>
              </section>

              <section className="card">
                <div className="card-heading">
                  <Scale size={18} />
                  PESO CORPORAL
                </div>
                <h2 className="metric">— kg</h2>
                <button
                  className="text-button"
                  onClick={() => setPage('Peso')}
                >
                  Registrar peso
                  <ChevronRight size={16} />
                </button>
              </section>

              <section className="card">
                <div className="card-heading">
                  <CalendarDays size={18} />
                  PLAN SEMANAL
                </div>
                <h2 className="metric">0 / 0</h2>
                <button
                  className="text-button"
                  onClick={() => setPage('Plan')}
                >
                  Ver planificación
                  <ChevronRight size={16} />
                </button>
              </section>
            </div>
          </>
        ) : page === 'Entreno' ? (
  <Workout />
) : (
          <>
            <p className="eyebrow">OBSESO</p>
            <h1>{page}</h1>
            <section className="card">
              <h2>Próximamente</h2>
              <p>Estamos construyendo esta sección.</p>
              <button
                className="primary-button"
                onClick={() => setPage('Inicio')}
              >
                Volver al inicio
              </button>
            </section>
          </>
        )}
      </main>

      <nav className="bottom-nav">
        {tabs.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={page === name ? 'nav-item active' : 'nav-item'}
            onClick={() => setPage(name)}
            aria-current={page === name ? 'page' : undefined}
          >
            <Icon size={22} strokeWidth={1.7} />
            <span>{name}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default App
