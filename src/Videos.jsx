function Videos({

  youtubeActivo,
  setYoutubeActivo

}) {

  return (

    <div className="youtube-page">

      {/* HEADER */}

      <div className="youtube-header">

        <h1>
          Playlist de Sonia 🎵
        </h1>

        <p>
          Canciones y recuerdos para acompañar
          este memorial familiar.
        </p>

      </div>

      {/* PLAYER */}

      <div className="youtube-player-wrapper">

        <iframe
          className="youtube-player"
          src="https://www.youtube.com/embed/videoseries?list=PLg4bNN2Kh_pN5eA5OENJyqdL1Fc20loyW"
          title="Playlist Mami Sonia"
          frameBorder="0"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

      </div>

      {/* CONTROLES */}

      <div className="youtube-controls">

        {!youtubeActivo ? (

          <button
            className="youtube-btn"
            onClick={() =>
              setYoutubeActivo(true)
            }
          >
            ▶ Reproducir en segundo plano
          </button>

        ) : (

          <button
            className="youtube-btn stop"
            onClick={() =>
              setYoutubeActivo(false)
            }
          >
            ⏸ Detener reproducción
          </button>

        )}

      </div>

    </div>

  )

}

export default Videos