import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import SeoHero from "@/components/seo/SeoHero";
import CtaBox from "@/components/seo/CtaBox";
import FaqBlock from "@/components/seo/FaqBlock";
import RelatedPages from "@/components/seo/RelatedPages";
import { SITE_CONFIG } from "@/lib/constants";

const PATH = "/no-me-entregan-el-auto-plan-de-ahorro";

export const metadata: Metadata = {
  title: "No me entregan el auto del plan de ahorro: qué hacer si pasó más de un año",
  description:
    "Si pasó la fecha estimada de entrega y tu auto de plan de ahorro no llega, incluso un año después, estos son los pasos para ordenar tu reclamo y qué podés exigir.",
  keywords: [
    "no me entregan el auto plan de ahorro",
    "plan de ahorro no entregan el auto",
    "auto plan de ahorro más de un año sin entrega",
    "fecha estimada de entrega plan de ahorro",
    "reclamo entrega auto plan de ahorro",
  ],
  alternates: { canonical: `${SITE_CONFIG.canonicalUrl}${PATH}` },
  openGraph: {
    title: "No me entregan el auto del plan de ahorro: qué hacer",
    description:
      "Pasó la fecha estimada y el auto no llega. Pasos concretos para ordenar tu reclamo.",
    url: `${SITE_CONFIG.canonicalUrl}${PATH}`,
    type: "article",
  },
};

const steps = [
  {
    title: "Juntá lo que tengas",
    body: "Contrato o solicitud de adhesión, comprobantes de las cuotas, número de grupo y orden, y cualquier mensaje o mail donde te hayan dado una fecha de entrega.",
  },
  {
    title: "Pedí por escrito el estado de tu entrega",
    body: "Escribile a la concesionaria y a la administradora del plan preguntando en qué estado está tu unidad y cuál es la fecha de entrega. Por escrito queda registro; por teléfono, no.",
  },
  {
    title: "Guardá cada respuesta y cada postergación",
    body: "Cada fecha que te dan y no se cumple suma. Anotá cuándo te la dieron, quién y por qué medio.",
  },
  {
    title: "No firmes prórrogas sin entender qué firmás",
    body: "Es común que pidan firmar un nuevo plazo o un cambio de modelo. Antes de firmar, consultá qué efecto tiene sobre tu reclamo.",
  },
  {
    title: "Hacé el reclamo formal",
    body: "Los planes de ahorro son una relación de consumo y están alcanzados por la Ley de Defensa del Consumidor. Según el caso, se puede reclamar ante Defensa del Consumidor, enviar una carta documento o avanzar judicialmente.",
  },
];

const faqs = [
  {
    question: "¿Cuánto tiempo de demora es demasiado?",
    answer:
      "No hay un número único: depende del contrato y de lo que te prometieron. Pero si la fecha estimada pasó hace meses, o más de un año, y nadie te explica por qué, ya vale la pena revisar el caso.",
  },
  {
    question: "¿Sigo pagando las cuotas mientras reclamo?",
    answer:
      "Antes de dejar de pagar conviene consultarlo, porque dejar de pagar puede tener consecuencias según tu contrato. Cada caso se analiza en particular.",
  },
  {
    question: "¿Qué puedo pedir si no me entregan el auto?",
    answer:
      "Según el caso, se puede exigir la entrega del vehículo, una compensación por la demora o, en algunas situaciones, la devolución de lo pagado. Por eso conviene revisar el contrato y los pagos antes de decidir.",
  },
  {
    question: "¿Puedo consultar si soy de otra provincia?",
    answer:
      "Sí. La primera consulta se hace por WhatsApp y no tiene costo, sin importar dónde vivas.",
  },
];

const relatedPages = [
  {
    href: "/demora-entrega-autoplan",
    label: "Demora en la entrega de autoplan",
    description: "Cuándo una demora deja de ser normal y señales de alerta.",
  },
  {
    href: "/carta-documento-autoplan",
    label: "Carta documento por autoplan",
    description: "Para qué sirve y cuándo conviene enviarla.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "No me entregan el auto del plan de ahorro: qué hacer si pasó más de un año",
      url: `${SITE_CONFIG.canonicalUrl}${PATH}`,
      author: { "@type": "Person", name: SITE_CONFIG.lawyer, jobTitle: "Abogado" },
      publisher: { "@type": "LegalService", name: SITE_CONFIG.name, url: SITE_CONFIG.canonicalUrl },
      inLanguage: "es-AR",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function NoMeEntreganElAutoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <SeoHero
          title="No me entregan el auto del plan de ahorro: qué hacer"
          titleHighlight="plan de ahorro"
          description="Te dieron una fecha estimada, pasó, y el auto sigue sin aparecer. Si ya van meses o más de un año, estos son los pasos para ordenar tu reclamo."
          secondaryLabel="Ver la página principal"
          secondaryHref="/"
        />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="relative w-full overflow-hidden rounded-3xl mb-12" style={{ aspectRatio: "16 / 10" }}>
            <Image
              src="/images/espera-calle.jpg"
              alt="Hombre en la vereda esperando un auto que no llega"
              fill
              sizes="(max-width: 768px) 92vw, 720px"
              style={{ objectFit: "cover", objectPosition: "center 35%" }}
            />
          </div>

          <p className="text-lg text-slate-600 leading-relaxed mb-12">
            Es la consulta que más se repite: la concesionaria marcó una fecha, la fecha pasó y
            cada vez que preguntás te dan una nueva. Mientras tanto seguís pagando cuotas. Que
            pase el tiempo no te quita derechos; al contrario, una espera larga y sin
            explicaciones suele ser parte del incumplimiento.
          </p>

          <section aria-labelledby="pasos" className="mb-14">
            <h2 id="pasos" className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-6">
              5 pasos si tu auto no llegó en la fecha estimada
            </h2>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-start gap-4 bg-white border border-slate-200 rounded-2xl p-5">
                  <span className="shrink-0 w-8 h-8 rounded-lg grid place-items-center font-bold text-sm" style={{ background: "var(--gold-soft)", color: "var(--gold-2)" }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#0F172A] mb-1">{s.title}</h3>
                    <p className="text-slate-600 text-[15px] leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <CtaBox
            heading="¿Ya pasó la fecha y seguís esperando?"
            description={`Contale tu caso a ${SITE_CONFIG.lawyer} por WhatsApp. La primera consulta no tiene costo.`}
            buttonLabel="Consultar ahora"
          />

          <section aria-labelledby="que-pedir" className="my-14">
            <h2 id="que-pedir" className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-5">
              Qué se puede pedir
            </h2>
            <ul className="space-y-3">
              {[
                "La entrega del vehículo en un plazo concreto",
                "Una compensación por el tiempo de demora",
                "En algunos casos, la devolución de lo pagado",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-slate-500 text-sm mt-5">
              Contenido orientativo. Cada caso depende del contrato, los pagos y lo que te
              comunicaron, y se analiza en particular.
            </p>
          </section>

          <FaqBlock faqs={faqs} heading="Preguntas frecuentes" />
          <RelatedPages pages={relatedPages} />
        </div>
      </main>
      <CtaBox
        heading="Tu auto tenía fecha. No sigas esperando sin respuesta."
        description="Escribinos por WhatsApp y revisamos tu caso sin costo."
        buttonLabel="Hablar por WhatsApp"
        variant="full"
      />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
