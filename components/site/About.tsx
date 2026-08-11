import { Figure } from "@/components/ui/Figure";
import { Reveal } from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";

const PILARES = [
  {
    titulo: "El pulpo seco de Dénia",
    texto:
      "Lo curamos como se ha hecho siempre en la Marina Alta: al sol y a la brisa, colgado hasta que la carne se concentra. Después, brasa, aceite y nada más.",
  },
  {
    titulo: "Arroces con su tiempo",
    texto:
      "Fondo de morralla hecho cada mañana y paella de hierro al fuego. Un arroz tarda lo que tarda: treinta y cinco minutos que se notan en el socarrat.",
  },
  {
    titulo: "Lo que trae la lonja",
    texto:
      "Compramos en la subasta de Dénia a diario. Por eso hay platos sin precio en la carta: depende de lo que haya entrado esa madrugada.",
  },
];

export function About() {
  return (
    <Section id="historia" className="bg-arena-50">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Su historia"
              title="Tres generaciones frente a la misma cala"
              intro="El Sendra nació como casa de comidas para los pescadores que faenaban en Les Rotes. Se servía lo que entraba en la barca y se cocinaba en la lumbre de la familia. Medio siglo después, el sitio es el mismo y la manera de trabajar también."
            />

            <div className="mt-10 space-y-7">
              {PILARES.map((pilar, index) => (
                <Reveal key={pilar.titulo} delay={index * 90}>
                  <div className="flex gap-5">
                    <span className="mt-1 font-display text-2xl text-terracota-400/70 lining-nums tabular-nums">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-xl text-mar-900">{pilar.titulo}</h3>
                      <p className="mt-2 leading-relaxed text-pretty text-mar-800/75">
                        {pilar.texto}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <figure className="mt-12 border-l-2 border-terracota-400 pl-6">
              <blockquote className="font-display text-xl leading-snug text-balance text-mar-900 sm:text-2xl">
                «Aquí no hay secreto: producto de la bahía, fuego bien llevado y no
                tener prisa.»
              </blockquote>
              <figcaption className="mt-3 text-sm text-mar-800/60">
                Familia Sendra, tercera generación en la cocina
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120} className="lg:pl-6">
            <div className="relative">
              <Figure
                imageKey="historiaPrincipal"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-4/5 w-full rounded-card shadow-elevada"
              />
              <div className="absolute -bottom-10 -left-6 w-40 sm:-left-10 sm:w-56">
                <Figure
                  imageKey="historiaSecundaria"
                  sizes="(max-width: 640px) 45vw, 22vw"
                  className="aspect-square w-full rounded-card border-[6px] border-arena-50 shadow-elevada"
                />
              </div>
              <div className="absolute -top-5 -right-4 rounded-card bg-mar-900 px-6 py-5 text-center shadow-elevada sm:-right-8">
                <p className="font-display text-3xl text-arena-50">35′</p>
                <p className="mt-1 text-[0.7rem] leading-tight tracking-wide text-arena-200/80 uppercase">
                  lo que tarda
                  <br />
                  un buen arroz
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
