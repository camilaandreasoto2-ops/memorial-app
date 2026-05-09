import sonidoMami from './assets/Sonido-Mami.png'

function Musica({
  isPlaying,
  toggleAudio
}) {

  return (

    <div className="music-modern-page">

      <div className="music-simple-card">

        {/* 🌸 PORTADA */}

        <div className="music-image-wrapper">

          <img
            src={sonidoMami}
            alt=""
            className={
              isPlaying
                ? 'music-main-image playing'
                : 'music-main-image'
            }
          />

        </div>

        {/* 🌸 BOTÓN */}

        <div className="music-button-area">

          <button
            className="music-main-button"
            onClick={toggleAudio}
          >

            {isPlaying
              ? '⏸ Pausar canción'
              : '▶ Reproducir canción'}

          </button>

        </div>

        {/* 🌸 LETRA */}

        <div className="lyrics-modern">

          <h3>
            Letra de la canción 🎵
          </h3>

          <div className="lyrics-box">

            <p>

              <strong>
                Verso 1
              </strong>

              <br /><br />

              Hoy el cielo se abrió despacito
              <br />
              y en silencio te vio descansar
              <br />
              Tus manos que tanto nos cuidaron
              <br />
              hoy se empiezan a soltar
              <br />
              Hay un nudo aquí en el pecho
              <br />
              que no se va a desatar
              <br />
              Pero entre lágrimas sabemos
              <br />
              que te tenemos que dejar volar

              <br /><br />

              <strong>
                Pre–Coro
              </strong>

              <br /><br />

              Y aunque duela para siempre
              <br />
              esta pena en el corazón
              <br />
              Hoy juntamos nuestras voces
              <br />
              para darte esta canción

              <br /><br />

              <strong>
                Coro
              </strong>

              <br /><br />

              Buen viaje, mami Sonia,
              vuela alto por favor
              <br />
              Te despedimos con lágrimas,
              pero llenos de tu amor
              <br />
              Fuiste el pilar de esta familia
              que supiste construir
              <br />
              Tu legado vive en cada abrazo,
              en cada forma de reír
              <br />
              Buen viaje, mami Sonia,
              gracias por tanto calor
              <br />
              Por ser la fuerza de tus hijos,
              de tus nietos y tu amor
              <br />
              Aunque ya no estés aquí,
              te sentimos junto a Dios
              <br />
              Porque desde lo más alto,
              seguirás cuidándonos

              <br /><br />

              <strong>
                Verso 2
              </strong>

              <br /><br />

              Tú viniste a este mundo
              con un sueño
              <br />
              y lo hiciste realidad
              <br />
              Crear una familia tan unida
              <br />
              única en su manera de amar
              <br />
              Hijos, nietos y bisnietos
              <br />
              todos te quieren agradecer
              <br />
              Que nos enseñaste que en la vida
              <br />
              lo más grande es querer

              <br /><br />

              <strong>
                Pre–Coro
              </strong>

              <br /><br />

              Hoy la casa está llenita
              <br />
              de recuerdos y de fe
              <br />
              Y aunque falte tu sonrisa
              <br />
              en nosotros siempre va a volver

              <br /><br />

              <strong>
                Coro
              </strong>

              <br /><br />

              Buen viaje, mami Sonia,
              vuela alto por favor
              <br />
              Te despedimos con lágrimas,
              pero llenos de tu amor
              <br />
              Fuiste el pilar de esta familia
              que supiste construir
              <br />
              Tu legado vive en cada historia
              que nos hace sonreír
              <br />
              Buen viaje, mami Sonia,
              gracias por tu corazón
              <br />
              Por tu forma inigualable
              de entregarnos tu amor
              <br />
              Aunque ya no estés aquí,
              te sentimos junto a Dios
              <br />
              Y sabemos que en lo alto
              seguirás mirándonos

              <br /><br />

              <strong>
                Puente
              </strong>

              <br /><br />

              Fue tan hermosa tu partida
              <br />
              que la vida nos regaló
              <br />
              Despedirte acompañada
              <br />
              de tu familia alrededor
              <br />
              Tomados todos de la mano
              <br />
              como a ti te habría gustado
              <br />
              Seguiremos bien unidos
              <br />
              como siempre nos has formado

              <br /><br />

              <strong>
                Verso 3
              </strong>

              <br /><br />

              Y si alguna vez la pena
              <br />
              nos quiere hacer caer
              <br />
              Recordaremos tu sonrisa
              <br />
              y volveremos a creer
              <br />
              Que tú sigues en nosotros
              <br />
              en la forma de vivir
              <br />
              En la mesa compartida
              <br />
              en las ganas de seguir

              <br /><br />

              <strong>
                Coro final
              </strong>

              <br /><br />

              Buen viaje, mami Sonia,
              nuestro eterno corazón
              <br />
              Tu nombre vive en la memoria
              de toda generación
              <br />
              Hijos, nietos y bisnietos
              prometemos continuar
              <br />
              Unidos y alegres
              como te gustaba mirar
              <br />
              Buen viaje, mami Sonia,
              nunca te vamos a olvidar
              <br />
              Porque en lo que hoy somos todos,
              tú te quedas para amar
              <br />
              Y aunque el tiempo pase y pase,
              algo es claro para mí:
              <br />
              Siempre serás el pilar
              <br />
              de lo que construiste aquí

            </p>

          </div>

        </div>

      </div>

    </div>

  )

}

export default Musica