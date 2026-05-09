import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function Panel({ usuario }) {

  const [recuerdos, setRecuerdos] = useState([])
  const [categorias, setCategorias] = useState([])

  const [filtro, setFiltro] = useState('pendientes')

  useEffect(() => {

    cargarRecuerdos()
    cargarCategorias()

  }, [])

  // 🌸 CARGAR RECUERDOS

  const cargarRecuerdos = async () => {

    const { data } = await supabase
      .from('recuerdos')
      .select(`
        *,
        categorias (
          nombre
        ),
        usuarios (
          nombre
        )
      `)
      .order('created_at', {
        ascending: false
      })

    if (data) {
      setRecuerdos(data)
    }

  }

  // 🌸 CATEGORÍAS

  const cargarCategorias = async () => {

    const { data } = await supabase
      .from('categorias')
      .select('*')

    if (data) {
      setCategorias(data)
    }

  }

  // ✅ APROBAR

  const aprobarRecuerdo = async (id) => {

    await supabase
      .from('recuerdos')
      .update({
        aprobado: true
      })
      .eq('id', id)

    cargarRecuerdos()

  }

  // ❌ RECHAZAR

  const rechazarRecuerdo = async (id) => {

    await supabase
      .from('recuerdos')
      .delete()
      .eq('id', id)

    cargarRecuerdos()

  }

  // 🏷️ CAMBIAR CATEGORÍA

  const cambiarCategoria = async (
    id,
    categoria_id
  ) => {

    await supabase
      .from('recuerdos')
      .update({
        categoria_id
      })
      .eq('id', id)

    cargarRecuerdos()

  }

  // 🌸 FILTROS

  const pendientes =
    recuerdos.filter(
      (r) => r.aprobado === false
    )

  const aprobados =
    recuerdos.filter(
      (r) => r.aprobado === true
    )

  const recuerdosFiltrados =

    filtro === 'pendientes'
      ? pendientes
      : aprobados

  return (

    <div className="admin-panel">

      {/* HEADER */}

      <div className="admin-header">

        <div>

          <h1>
            Administración
          </h1>

          <p>
            Gestiona recuerdos enviados
          </p>

        </div>

        <div className="admin-user">

          👑 {usuario.nombre}

        </div>

      </div>

      {/* STATS */}

      <div className="admin-stats">

        <div className="admin-stat-card">

          <h2>
            {pendientes.length}
          </h2>

          <span>
            Pendientes
          </span>

        </div>

        <div className="admin-stat-card">

          <h2>
            {aprobados.length}
          </h2>

          <span>
            Aprobados
          </span>

        </div>

      </div>

      {/* FILTROS */}

      <div className="admin-filters">

        <button
          className={
            filtro === 'pendientes'
              ? 'active'
              : ''
          }
          onClick={() =>
            setFiltro('pendientes')
          }
        >
          Pendientes
        </button>

        <button
          className={
            filtro === 'aprobados'
              ? 'active'
              : ''
          }
          onClick={() =>
            setFiltro('aprobados')
          }
        >
          Aprobados
        </button>

      </div>

      {/* LISTA */}

      <div className="admin-list">

        {recuerdosFiltrados.map((item) => (

          <div
            className="admin-card"
            key={item.id}
          >

            {/* MEDIA */}

            <div className="admin-media">

              {item.tipo === 'foto' && (

                <img
                  src={item.archivo_url}
                  alt=""
                />

              )}

              {item.tipo === 'video' && (

                <video
                  src={item.archivo_url}
                  controls
                />

              )}

            </div>

            {/* INFO */}

            <div className="admin-info">

              <div className="admin-top">

                <span className="admin-badge">
                  {item.tipo}
                </span>

              </div>

              <h3>
                {item.descripcion}
              </h3>

              <p>

                Por {
                  item.usuarios?.nombre ||
                  'Usuario'
                }

              </p>

              <small>

                {
                  new Date(
                    item.created_at
                  ).toLocaleDateString()
                }

              </small>

              {/* CATEGORÍA */}

              <select
                value={
                  item.categoria_id || ''
                }
                onChange={(e) =>
                  cambiarCategoria(
                    item.id,
                    e.target.value
                  )
                }
              >

                <option value="">
                  Sin categoría
                </option>

                {categorias.map((cat) => (

                  <option
                    key={cat.id}
                    value={cat.id}
                  >
                    {cat.nombre}
                  </option>

                ))}

              </select>

              {/* BOTONES */}

              <div className="admin-actions">

                {!item.aprobado && (

                  <button
                    className="btn-aprobar"
                    onClick={() =>
                      aprobarRecuerdo(item.id)
                    }
                  >
                    Aprobar
                  </button>

                )}

                <button
                  className="btn-rechazar"
                  onClick={() =>
                    rechazarRecuerdo(item.id)
                  }
                >
                  Rechazar
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}

export default Panel