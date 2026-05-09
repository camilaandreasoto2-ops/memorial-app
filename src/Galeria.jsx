import { useEffect, useState } from "react"
import { supabase } from "./supabaseClient"

function Galeria({ usuario }) {

  const [recuerdos, setRecuerdos] = useState([])
  const [comentarios, setComentarios] = useState([])
  const [categorias, setCategorias] = useState([])

  const [filtro, setFiltro] = useState("todos")

  const [openModal, setOpenModal] = useState(false)
  const [comentario, setComentario] = useState("")

  useEffect(() => {
    cargarDatos()
  }, [])

  // 🌸 CARGAR DATOS

  const cargarDatos = async () => {

    // 📸 recuerdos

    const { data: recs } = await supabase
      .from("recuerdos")
      .select("*")
      .eq("aprobado", true)
      .in("tipo", ["foto", "video"])
      .order("created_at", {
        ascending: false
      })

    // 💬 comentarios

    const { data: coms } = await supabase
      .from("comentarios")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    // 🏷️ categorías

    const { data: cats } = await supabase
      .from("categorias")
      .select("*")

    setRecuerdos(recs || [])
    setComentarios(coms || [])
    setCategorias(cats || [])

  }

  // 🔎 FILTRO

  const recuerdosFiltrados =
    filtro === "todos"
      ? recuerdos
      : recuerdos.filter(
          (r) => r.categoria_id === filtro
        )

  // 🌸 MEZCLA COMENTARIOS + RECUERDOS

  const contenido = []

  recuerdosFiltrados.forEach((item, index) => {

    contenido.push({
      tipo: "recuerdo",
      data: item
    })

    // insertar comentarios entre recuerdos

    if (comentarios[index]) {

      contenido.push({
        tipo: "comentario",
        data: comentarios[index]
      })

    }

  })

  // 💬 SUBIR COMENTARIO

  const subirComentario = async () => {

    if (!comentario) {
      return alert("Escribe un comentario")
    }

    await supabase
      .from("comentarios")
      .insert({
        usuario_id: usuario.id,
        texto: comentario
      })

    setComentario("")
    setOpenModal(false)

    cargarDatos()

  }

  return (

    <div className="galeria-section">

      {/* HEADER */}

      <div className="card galeria-header">

        <div>

          <h2>
            Galería de recuerdos
          </h2>

          <p>
            Momentos que siempre vivirán
            en nuestros corazones.
          </p>

        </div>

        <button
          className="btn-comentario"
          onClick={() => setOpenModal(true)}
        >
          + Comentario
        </button>

      </div>

      {/* FILTROS */}

      <div className="filtros">

        <button
          className={
            filtro === "todos"
              ? "active"
              : ""
          }
          onClick={() =>
            setFiltro("todos")
          }
        >
          Todos
        </button>

        {categorias.map((cat) => (

          <button
            key={cat.id}
            className={
              filtro === cat.id
                ? "active"
                : ""
            }
            onClick={() =>
              setFiltro(cat.id)
            }
          >
            {cat.nombre}
          </button>

        ))}

      </div>

      {/* 🌸 GRID */}

      <div className="galeria-grid">

        {contenido.map((item, index) => (

          item.tipo === "recuerdo" ? (

            <div
              className="galeria-item"
              key={index}
            >

              {item.data.tipo === "foto" && (

                <img
                  src={item.data.archivo_url}
                  alt=""
                />

              )}

              {item.data.tipo === "video" && (

                <video
                  src={item.data.archivo_url}
                  controls
                />

              )}

              <div className="galeria-info">

                <p>
                  {item.data.descripcion}
                </p>

                <span>

                  {new Date(
                    item.data.created_at
                  ).toLocaleDateString()}

                </span>

              </div>

            </div>

          ) : (

            <div
              className="comentario-card"
              key={index}
            >

              <div className="heart">
                ♡
              </div>

              <p>
                {item.data.texto}
              </p>

              <span>

                {new Date(
                  item.data.created_at
                ).toLocaleDateString()}

              </span>

            </div>

          )

        ))}

      </div>

      {/* VACÍO */}

      {contenido.length === 0 && (

        <div className="card">

          <p className="sin-velas">
            No hay recuerdos aún
          </p>

        </div>

      )}

      {/* 🌸 MODAL COMENTARIO */}

      {openModal && (

        <div className="modal">

          <div className="modal-content">

            <h3>
              Compartir comentario
            </h3>

            <textarea
              placeholder="Escribe un recuerdo..."
              value={comentario}
              onChange={(e) =>
                setComentario(e.target.value)
              }
            />

            <button onClick={subirComentario}>
              Publicar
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

    </div>

  )

}

export default Galeria