import { useState, useEffect, useRef } from 'react'
import './App.css'

import fondo from './assets/fondo-portada.png'
import fondoHeader from './assets/fondo-horizontal.png'
import musicaSonia from './assets/mami-sonia.mp3'

import { supabase } from './supabaseClient'

import Galeria from './Galeria'
import Musica from './Musica'
import Videos from './Videos'
import Jardin from './Jardin'
import Panel from './Panel'

function App() {

  const [nombre, setNombre] = useState('')
  const [usuario, setUsuario] = useState(null)
  const [vista, setVista] = useState('home')

  // 🎵 AUDIO GLOBAL

  const audioRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [youtubeActivo, setYoutubeActivo] = useState(false)

  const toggleAudio = () => {

    if (!audioRef.current) return

    if (isPlaying) {

      audioRef.current.pause()
      setIsPlaying(false)

    } else {

      audioRef.current.play()
      setIsPlaying(true)

    }

  }

  // 🔐 LOGIN

  const entrar = async () => {

    if (!nombre.trim()) {
      return alert('Ingresa tu nombre y apellido')
    }

    const nombreLimpio = nombre.trim()

    // 🔎 Buscar usuario

    const { data: usuarioExistente } = await supabase
      .from('usuarios')
      .select('*')
      .ilike('nombre', nombreLimpio)
      .maybeSingle()

    // ✅ Si existe

    if (usuarioExistente) {

      setUsuario(usuarioExistente)
      return

    }

    // ➕ Crear usuario nuevo

    const { data: nuevoUsuario, error } = await supabase
      .from('usuarios')
      .insert({
        nombre: nombreLimpio,
        es_admin: false
      })
      .select()
      .single()

    if (error) {
      return alert('Error creando usuario')
    }

    setUsuario(nuevoUsuario)

  }

  // 🌸 PORTADA

  if (!usuario) {

    return (

      <div
        className="portada"
        style={{
          backgroundImage: `url(${fondo})`
        }}
      >

        <div className="overlay">

          <div className="contenido">

            <img
              src="https://toyyzdcxkainioyvjopj.supabase.co/storage/v1/object/public/recuerdos/1777417175815_Mami.jpg"
              className="foto"
              alt=""
            />

            <h3>
              Bienvenidos a la familia y amigos de
            </h3>

            <h1 className="titulo">
              Sonia 💜
            </h1>

            <p className="descripcion">
              Un espacio creado con amor para recordar,
              compartir y mantener viva su memoria.
            </p>

            <div className="bloque-login">

              <input
                placeholder="Nombre y apellido"
                value={nombre}
                onChange={(e) =>
                  setNombre(e.target.value)
                }
              />

              <button onClick={entrar}>
                Ingresar
              </button>

            </div>

          </div>

        </div>

      </div>

    )

  }

  // 👑 PANEL ADMIN

  if (usuario.es_admin) {

    return (
      <Panel usuario={usuario} />
    )

  }

  // 🌸 PANEL USUARIO

  return (

    <PanelUsuario
      usuario={usuario}
      vista={vista}
      setVista={setVista}
      audioRef={audioRef}
      isPlaying={isPlaying}
      toggleAudio={toggleAudio}
      youtubeActivo={youtubeActivo}
      setYoutubeActivo={setYoutubeActivo}
    />

  )

}

/* 🌸 PANEL */

function PanelUsuario({

  usuario,
  vista,
  setVista,

  audioRef,
  isPlaying,
  toggleAudio,

  youtubeActivo,
  setYoutubeActivo

}) {

  const [openModal, setOpenModal] = useState(false)

  const [archivo, setArchivo] = useState(null)
  const [descripcion, setDescripcion] = useState('')
  const [tipo, setTipo] = useState('foto')
  const [categoria, setCategoria] = useState('')

  const [categorias, setCategorias] = useState([])

  // 🕯️ SOLO VISUAL

  const [velas, setVelas] = useState([])

  const [openFamily, setOpenFamily] = useState(null)

  // 🌳 FAMILIAS

  const familias = {

    angelica: {
      titulo: 'Angélica Soto Castro + Raul Cortes',
      hijos: [
        'Lidia Cortes → Gonzalo, Ignacia',
        'Mackarena Cortes → Constanza, Aylin, Derin',
        'Carolina Cortes → Antonia, Belen, Liam',
        'Raul Cortes + Constanza → Lidia'
      ]
    },

    virna: {
      titulo: 'Virna Soto Castro + Daniel Gutierrez',
      hijos: [
        'Daniel Gutierrez → Julieta',
        'Romina Gutierrez → Pascale, Maite',
        'Cristobal Gutierrez → Sin hijos'
      ]
    },

    manuel: {
      titulo: 'Manuel Soto Castro + Mariela Saez',
      hijos: [
        'Jose Manuel → Agustin, Aylin',
        'Javiera Soto + Felipe → Mateo',
        'Millaray Soto + Alexander → Darlin',
        'Saray Soto'
      ]
    },

    ruben: {
      titulo: 'Rubén Soto Castro + Nicol Muñoz',
      hijos: [
        'Agustin Soto',
        'Anais Soto'
      ]
    },

    delia: {
      titulo: 'Delia Soto Castro + Ricardo Ojeda',
      hijos: [
        'Camila Ojeda',
        'Gabriel Ojeda',
        'Maria Jose Ojeda'
      ]
    },

    patricia: {
      titulo: 'Patricia Soto Castro + Carlos Saez',
      hijos: [
        'Nicolas Ferrada + Samyra → Santino',
        'Emilio Saez'
      ]
    }

  }

  // 🔥 CARGAS INICIALES

  useEffect(() => {

    cargarCategorias()

  }, [])

  // 🔥 CATEGORÍAS

  const cargarCategorias = async () => {

    const { data } = await supabase
      .from('categorias')
      .select('*')

    if (data) {
      setCategorias(data)
    }

  }

  // 🕯️ VELA VISUAL

  const encenderVela = () => {

    setVelas((prev) => [

      ...prev,

      {
        id: Date.now()
      }

    ])

  }

  // 📤 SUBIR RECUERDO

  const subirRecuerdo = async () => {

    if (!archivo) {
      return alert('Selecciona un archivo')
    }

    if (!descripcion) {
      return alert('Escribe una descripción')
    }

    const nombreArchivo =
      Date.now() + '_' + archivo.name

    const { error } = await supabase.storage
      .from('recuerdos')
      .upload(nombreArchivo, archivo)

    if (error) {
      return alert('Error subiendo archivo')
    }

    const { data } = supabase.storage
      .from('recuerdos')
      .getPublicUrl(nombreArchivo)

    await supabase
      .from('recuerdos')
      .insert({
        usuario_id: usuario.id,
        tipo,
        archivo_url: data.publicUrl,
        descripcion,
        categoria_id: categoria || null,
        aprobado: false
      })

    alert('💜 Recuerdo enviado')

    setOpenModal(false)

    setArchivo(null)
    setDescripcion('')
    setCategoria('')
    setTipo('foto')

  }

  return (

    <div className="user-panel">

      {/* 🎵 AUDIO GLOBAL */}

      <audio
        ref={audioRef}
        src={musicaSonia}
        loop
      />

    {/* 🌸 PLAYER YOUTUBE GLOBAL */}
    {youtubeActivo && (

    <iframe
      style={{
        position: 'fixed',
        bottom: '-9999px',
        left: '-9999px',
        width: '1px',
        height: '1px',
        opacity: 0,
        pointerEvents: 'none'
      }}
      src="https://www.youtube.com/embed/videoseries?list=PLg4bNN2Kh_pN5eA5OENJyqdL1Fc20loyW&autoplay=1"
      title="Playlist Sonia"
      allow="autoplay"
    />
    )}

      {/* HEADER */}

      <div className="user-header">

        <img
          src={fondoHeader}
          className="header-bg"
          alt=""
        />

        <div className="header-overlay">

          <img
            src="https://toyyzdcxkainioyvjopj.supabase.co/storage/v1/object/public/recuerdos/1777417175815_Mami.jpg"
            className="user-avatar"
            alt=""
          />

          <h1>
            Sonia de las Mercedes Castro Saavedra
          </h1>

          <p className="fechas">
            1948 - 2025
          </p>

          <span className="frase">
            Siempre en nuestros corazones
          </span>

        </div>

      </div>

      {/* TABS */}

      <div className="user-tabs">

        <span
          className={
            vista === 'home'
              ? 'active'
              : ''
          }
          onClick={() =>
            setVista('home')
          }
        >
          Historia
        </span>

        <span
          className={
            vista === 'galeria'
              ? 'active'
              : ''
          }
          onClick={() =>
            setVista('galeria')
          }
        >
          Galería
        </span>

        <span
          className={
            vista === 'musica'
              ? 'active'
              : ''
          }
          onClick={() =>
            setVista('musica')
          }
        >
          Música
        </span>

        <span
          className={
            vista === 'youtube'
              ? 'active'
              : ''
          }
          onClick={() =>
            setVista('youtube')
          }
        >
          Youtube
        </span>

        <span
          className={
            vista === 'jardin'
              ? 'active'
              : ''
          }
          onClick={() =>
            setVista('jardin')
          }
        >
          Jardín de Sonia
        </span>

      </div>

      {/* 🌸 CONTENIDO DINÁMICO */}

      {vista === 'home' && (

        <>

          {/* HISTORIA */}

          <div className="card">

            <h3>
              Su historia
            </h3>

            <p>
              Sonia fue una mujer amorosa,
              dedicada completamente a su familia.
              Su legado vive en cada generación
              que formó con amor y fortaleza.
            </p>

          </div>

          {/* 🌳 ÁRBOL */}

          <div className="card">

            <h3>
              Árbol familiar
            </h3>

            <div className="tree">

              <div className="tree-root">

                Sonia Castro Saavedra
                <br />
                +
                <br />
                Manuel Soto Recabarren

              </div>

              <div className="tree-grid">

                {Object.entries(familias).map(
                  ([key, familia]) => (

                    <div
                      className="tree-box"
                      key={key}
                    >

                      <div className="tree-box-header">

                        <span>
                          {familia.titulo.split('+')[0]}
                        </span>

                        <button
                          onClick={() =>
                            setOpenFamily(
                              openFamily === key
                                ? null
                                : key
                            )
                          }
                        >
                          {
                            openFamily === key
                              ? '−'
                              : '+'
                          }
                        </button>

                      </div>

                      {openFamily === key && (

                        <div className="tree-family">

                          <h5>
                            {familia.titulo}
                          </h5>

                          {familia.hijos.map(
                            (hijo, index) => (
                              <p key={index}>
                                {hijo}
                              </p>
                            )
                          )}

                        </div>

                      )}

                    </div>

                  )
                )}

              </div>

            </div>

          </div>

          {/* 🕯️ VELAS */}

          <div className="card">

            <h3>
              Velas encendidas
            </h3>

            <div className="velas-grid">

              {velas.length > 0 ? (

                velas.map((vela) => (

                  <div
                    key={vela.id}
                    className="vela-item"
                  >
                    🕯️
                  </div>

                ))

              ) : (

                <p className="sin-velas">
                  Aún no hay velas encendidas
                </p>

              )}

            </div>

          </div>

          {/* ACCIONES */}

          <div className="acciones-user">

            <div className="card accion">

              <h4>
                Encendamos una vela
              </h4>

              <button
                className="btn-outline"
                onClick={encenderVela}
              >
                ♡ Encender vela
              </button>

            </div>

            <div className="card accion">

              <h4>
                Comparte un recuerdo
              </h4>

              <button
                className="btn-main"
                onClick={() =>
                  setOpenModal(true)
                }
              >
                + Compartir
              </button>

            </div>

          </div>

        </>

      )}

      {/* 🌸 GALERÍA */}

      {vista === 'galeria' && (
        <Galeria usuario={usuario} />
      )}

      {/* 🎵 MÚSICA */}

      {vista === 'musica' && (

        <Musica
          isPlaying={isPlaying}
          toggleAudio={toggleAudio}
        />

      )}

      {/* 🎥 YB */}

      {vista === 'youtube' && (

        <Videos
          youtubeActivo={youtubeActivo}
          setYoutubeActivo={setYoutubeActivo}
        />

      )}

      {/* 🌸 JARDÍN */}

      {vista === 'jardin' && (

        <Jardin usuario={usuario} />

      )}

      {/* 🌸 MODAL */}

      {openModal && (

        <div className="modal">

          <div className="modal-content">

            <h3>
              Compartir recuerdo
            </h3>

            <select
              value={tipo}
              onChange={(e) =>
                setTipo(e.target.value)
              }
            >

              <option value="foto">
                Foto
              </option>

              <option value="video">
                Video
              </option>

            </select>

            <input
              type="file"
              accept={
                tipo === 'foto'
                  ? 'image/*'
                  : 'video/*'
              }
              onChange={(e) =>
                setArchivo(
                  e.target.files[0]
                )
              }
            />

            <select
              value={categoria}
              onChange={(e) =>
                setCategoria(
                  e.target.value
                )
              }
            >

              <option value="">
                Selecciona categoría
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

            <textarea
              placeholder="Escribe un mensaje..."
              value={descripcion}
              onChange={(e) =>
                setDescripcion(
                  e.target.value
                )
              }
            />

            <button
              onClick={subirRecuerdo}
            >
              Enviar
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

export default App