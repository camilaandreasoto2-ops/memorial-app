import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

const floresDisponibles = [

  '🌷',
  '🌹',
  '🌼',
  '🌻',
  '💜',
  '🌸'

]

function Jardin({ usuario }) {

  const [flores, setFlores] = useState([])

  const [openModal, setOpenModal] = useState(false)

  const [mensaje, setMensaje] = useState('')
  const [florSeleccionada, setFlorSeleccionada] = useState('🌷')

  const [florActiva, setFlorActiva] = useState(null)

  // 🌸 CARGAR FLORES

  useEffect(() => {

    cargarFlores()

  }, [])

  const cargarFlores = async () => {

    const { data } = await supabase
      .from('flores')
      .select(`
        *,
        usuarios (
          nombre
        )
      `)
      .order('created_at', {
        ascending: false
      })

    if (data) {
      setFlores(data)
    }

  }

  // 🌷 PLANTAR FLOR

  const plantarFlor = async () => {

    if (!mensaje) {
      return alert('Escribe un mensaje')
    }

    const randomX =
      Math.floor(Math.random() * 80)

    const randomY =
      Math.floor(Math.random() * 70)

    await supabase
      .from('flores')
      .insert({

        usuario_id: usuario.id,

        mensaje,

        flor: florSeleccionada,

        pos_x: randomX,

        pos_y: randomY

      })

    setMensaje('')
    setFlorSeleccionada('🌷')

    setOpenModal(false)

    cargarFlores()

  }

  return (

    <div className="jardin-page">

      {/* HEADER */}

      <div className="jardin-header">

        <h1>
          Jardín de Sonia 🌸
        </h1>

        <p>
          Cada flor representa un recuerdo,
          amor y presencia eterna.
        </p>

        <button
          className="btn-plantar"
          onClick={() =>
            setOpenModal(true)
          }
        >
          + Plantar flor
        </button>

      </div>

      {/* JARDÍN */}

      <div className="jardin-area">

        {/* FLORES */}

        {flores.map((flor) => (

          <button
            key={flor.id}
            className="flor-item"
            style={{
              left: `${flor.pos_x}%`,
              top: `${flor.pos_y}%`
            }}
            onClick={() =>
              setFlorActiva(flor)
            }
          >

            {flor.flor}

          </button>

        ))}

        {/* BRILLOS */}

        <div className="sparkle sparkle1" />
        <div className="sparkle sparkle2" />
        <div className="sparkle sparkle3" />
        <div className="sparkle sparkle4" />

      </div>

      {/* 🌸 MODAL PLANTAR */}

      {openModal && (

        <div className="modal">

          <div className="modal-content">

            <h3>
              Plantar una flor 🌷
            </h3>

            {/* FLORES */}

            <div className="selector-flores">

              {floresDisponibles.map((flor) => (

                <button
                  key={flor}
                  className={
                    florSeleccionada === flor
                      ? 'flor-select active'
                      : 'flor-select'
                  }
                  onClick={() =>
                    setFlorSeleccionada(flor)
                  }
                >

                  {flor}

                </button>

              ))}

            </div>

            {/* MENSAJE */}

            <textarea
              placeholder="Escribe un mensaje..."
              value={mensaje}
              onChange={(e) =>
                setMensaje(e.target.value)
              }
            />

            {/* BOTONES */}

            <button
              onClick={plantarFlor}
            >
              Plantar flor
            </button>

            <button
              onClick={() =>
                setOpenModal(false)
              }
            >
              Cancelar
            </button>

          </div>

        </div>

      )}

      {/* 🌸 MODAL FLOR */}

      {florActiva && (

        <div className="modal">

          <div className="modal-content flor-modal">

            <div className="flor-big">

              {florActiva.flor}

            </div>

            <h3>

              {
                florActiva.usuarios?.nombre ||
                'Familia'
              }

            </h3>

            <p className="flor-mensaje">

              {florActiva.mensaje}

            </p>

            <span className="flor-fecha">

              {
                new Date(
                  florActiva.created_at
                ).toLocaleDateString()
              }

            </span>

            <button
              onClick={() =>
                setFlorActiva(null)
              }
            >
              Cerrar
            </button>

          </div>

        </div>

      )}

    </div>

  )

}

export default Jardin