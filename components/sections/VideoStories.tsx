import LoopVideo from "@/components/ui/LoopVideo";
import WhatsAppLink from "@/components/ui/WhatsAppLink";

export default function VideoStories() {
  return (
    <section className="section-pad band-ink" id="videos">
      <div className="wrap">
        <div className="vstories">
          <div className="vstories-copy reveal">
            <span className="eyebrow on-dark">Así se vive la espera</span>
            <h2>Un año mirando el garage vacío</h2>
            <p>
              Pagás las cuotas todos los meses, la fecha de entrega se corre y
              nadie te da una respuesta concreta. No es normal y no tenés por qué
              seguir esperando sin hacer nada.
            </p>
            <p className="vs-quote">
              Si la fecha estimada ya pasó, es momento de revisar tu caso.
            </p>
            <WhatsAppLink location="video_stories" className="btn btn-wa btn-lg">
              Contanos tu caso por WhatsApp
            </WhatsAppLink>
          </div>

          <div className="reveal">
            <div className="vstories-grid">
              <div className="vcard">
                <LoopVideo
                  src="/videos/espera-calendario.mp4"
                  poster="/videos/espera-calendario.jpg"
                  label="Hombre con un calendario marcado frente a su garage vacío"
                />
                <span className="vcard-tag">La fecha que no se cumplió</span>
              </div>
              <div className="vcard">
                <LoopVideo
                  src="/videos/garage-vacio.mp4"
                  poster="/videos/garage-vacio.jpg"
                  label="Hombre frente a un garage vacío mirando su celular"
                />
                <span className="vcard-tag">Sin respuestas</span>
              </div>
            </div>
            <p className="vnote">Recreaciones ilustrativas.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
