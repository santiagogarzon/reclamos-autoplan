import Image from "next/image";
import WhatsAppLink from "@/components/ui/WhatsAppLink";

const STEPS = [
  {
    img: "/images/fecha-calendario.jpg",
    alt: "Manos sosteniendo un calendario de marzo con el día 15 marcado en rojo",
    label: "La fecha",
    title: "Te marcaron una fecha de entrega",
    text: "Firmaste, pagaste y la concesionaria te dio una fecha estimada. La anotaste y empezaste a contar los días.",
  },
  {
    img: "/images/espera-calle.jpg",
    alt: "Hombre en la vereda mirando la calle, esperando un auto que no llega",
    label: "La espera",
    title: "Pasan los meses y nadie te responde",
    text: "La fecha se corre una y otra vez. Pasa un año, seguís pagando cuotas y solo recibís respuestas vagas.",
  },
  {
    img: "/images/entrega-llaves.jpg",
    alt: "Entrega de llaves de un auto plateado frente a una casa",
    label: "El reclamo",
    title: "Reclamar a tiempo cambia la conversación",
    text: "Con tu contrato y tus pagos revisamos qué incumplieron y qué podés exigir: la entrega del auto, una compensación o la devolución de lo pagado.",
  },
];

export default function Story() {
  return (
    <section className="section-pad band-alt" id="tu-caso">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow center">¿Te pasa esto?</span>
          <h2>Te dijeron marzo. Ya pasó más de un año.</h2>
          <p>
            Es la historia que más escuchamos: una fecha estimada que nunca se
            cumple y una espera que nadie explica.
          </p>
        </div>

        <ol className="story reveal">
          {STEPS.map((s, i) => (
            <li key={s.img} className="story-card">
              <div className="story-img">
                <Image
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 760px) 92vw, 360px"
                  style={{ objectFit: "cover", objectPosition: "center 40%" }}
                />
                <span className="story-step">
                  {String(i + 1).padStart(2, "0")} · {s.label}
                </span>
              </div>
              <div className="story-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="story-cta">
          <WhatsAppLink location="story" className="btn btn-wa btn-lg">
            Me pasa esto: quiero consultar
          </WhatsAppLink>
          <p className="story-note">
            <a href="/no-me-entregan-el-auto-plan-de-ahorro" className="arrow-link">Qué hacer si no te entregan el auto →</a>
          </p>
          <p className="story-note">
            Consulta sin costo. Imágenes ilustrativas: cada caso se analiza en
            particular y el resultado depende de cada situación.
          </p>
        </div>
      </div>
    </section>
  );
}
