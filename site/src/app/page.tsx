import Image from "next/image";
import logo from "@/assets/logo.jpg";
import { Gallery } from "@/components/Gallery";
import { NaraLogo } from "@/components/NaraLogo";
import { Reveal } from "@/components/Reveal";
import styles from "./page.module.css";

const services = [
  {
    title: "Instagram e Google",
    lead: "Planeamos, fotografamos, filmamos, editamos e publicamos.",
    detail: "Com Stories, partilhas de clientes autorizadas e Perfil de Empresa no Google atualizado.",
  },
  {
    title: "Captação mensal",
    lead: "Um dia completo ou dois meios dias, pelo mesmo valor.",
    detail: "Dividir ajuda a anunciar cada novidade no início da semana em que chega ao balcão.",
  },
  {
    title: "Reunião mensal",
    lead: "Vemos os resultados e decidimos o que ajustar.",
    detail: "Ao fim de três meses, revemos juntos a continuidade da parceria.",
  },
];

export default function Page() {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="titulo">
        <div className={styles.intro}>
          <p className={styles.signature}>
            <span className={styles.nara}>
              <NaraLogo />
              <span>agency</span>
            </span>
            <span>×</span>
            <Image className={styles.logo} src={logo} alt="" width={36} height={36} />
            <span>Mezzo Goods</span>
          </p>
          <p className={styles.eyebrow}>Proposta de gestão de redes sociais · Aveiro</p>
          <h1 id="titulo">Três formas de ver a&nbsp;Mezzo.</h1>
          <p className={styles.lead}>
            Imaginámos três estilos para o vosso Instagram. Qual deles se parece mais convosco?
          </p>
        </div>

        <Gallery />

        <div className={styles.summary}>
          <p className={styles.price}>
            <strong>350&nbsp;€</strong> <span>por mês</span>
          </p>
          <ul className={styles.terms}>
            <li>
              <strong>Mínimo de 3 meses</strong> <span>1&nbsp;050&nbsp;€ no total</span>
            </li>
            <li>
              <strong>3 publicações por semana</strong>{" "}
              <span>1 Reel e 2 posts de fotografia ou carrossel</span>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.service} aria-labelledby="servico">
        <Reveal>
          <h2 id="servico">O que fica por nossa conta</h2>
        </Reveal>
        <Reveal>
          <ul className={styles.columns}>
            {services.map(({ title, lead, detail }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p className={styles.point}>{lead}</p>
                <p className={styles.detail}>{detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <p className={styles.launch}>
            <strong>Nos primeiros dois meses,</strong>{" "}
            <span>
              reforçamos as captações e as publicações sempre que o lançamento o justificar, em
              datas combinadas e sem custo adicional.
            </span>
          </p>
        </Reveal>
      </section>

      <section className={styles.invite} id="convite" aria-labelledby="convite-titulo">
        <div className={styles.inviteInner}>
          <Reveal className={styles.inviteText}>
            <h2 id="convite-titulo">A meio caminho, <span className={styles.nowrap}>encontramo-nos</span> na&nbsp;Mezzo.</h2>
            <p>
              Na reunião presencial, apresentamos a proposta de planeamento para o primeiro mês e
              alinhamos as prioridades de lançamento.
            </p>
            <a className={styles.action} href="tel:+351915108717">
              Ligar 915&nbsp;108&nbsp;717
            </a>
          </Reveal>
          <div className={styles.photo}>
            <Image
              src="/mezzo/capa.webp"
              alt=""
              width={1536}
              height={1024}
              sizes="(min-width: 960px) 640px, 1px"
            />
          </div>
        </div>
        <footer className={styles.footer}>
          Design, gestão de tráfego pago e websites estão disponíveis mediante proposta separada.
        </footer>
      </section>
    </main>
  );
}
