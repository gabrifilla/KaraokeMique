import { lang, tr } from "./i18n";
import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icons";
import { Brand } from "./Branding";
import { LangToggle } from "./LangToggle";
import "./tutorial.css";

const EMAIL = "gabrifillac@gmail.com";
const YOUTUBE_TERMS = "https://www.youtube.com/t/terms";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const GIPHY_PRIVACY =
  "https://support.giphy.com/hc/en-us/articles/360032872931-GIPHY-Privacy-Policy";

const External = ({ to, children }: { to: string; children: ReactNode }) => (
  <a href={to} target="_blank" rel="noreferrer">
    {children}
  </a>
);
const Email = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

type Section = { id: string; title: string; content: ReactNode };
type Policy = { updated: string; intro: ReactNode; sections: Section[] };

// Texto corrido, com links no meio das frases: cada idioma fica inteiro aqui,
// em vez de quebrado em pedaços no dicionário. Mudou um, mude o outro.
const pt: Policy = {
  updated: "Última atualização: 1º de janeiro de 2027",
  intro: (
    <>
      O Karaoke Míque (KaraokeMique) não pede cadastro, e-mail nem senha. Esta
      página explica o que o app guarda durante a festa, por quanto tempo e com
      quem os dados são compartilhados.
    </>
  ),
  sections: [
    {
      id: "youtube",
      title: "Uso do YouTube",
      content: (
        <>
          <p>
            O Karaoke Míque usa os Serviços de API do YouTube (YouTube API
            Services) para buscar músicas e tocar os vídeos no palco. Ao usar o
            app, você também concorda com os{" "}
            <External to={YOUTUBE_TERMS}>Termos de Serviço do YouTube</External>
            . O tratamento de dados pelo Google está na{" "}
            <External to={GOOGLE_PRIVACY}>
              Política de Privacidade do Google
            </External>
            .
          </p>
          <ul>
            <li>
              <strong>Busca:</strong> o texto que você digita vai do nosso
              servidor para o YouTube, sem seu apelido e sem o endereço IP do
              seu aparelho.
            </li>
            <li>
              <strong>Vídeos e miniaturas:</strong> são carregados direto do
              YouTube pelo aparelho. Com isso, o YouTube recebe dados como o
              endereço IP e o tipo de navegador, pode usar cookies e tecnologias
              parecidas e pode mostrar anúncios.
            </li>
            <li>
              <strong>Sua conta do YouTube:</strong> o app não pede login do
              Google e não acessa sua conta, seu histórico nem suas playlists.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "dados",
      title: "O que o app guarda",
      content: (
        <ul>
          <li>
            <strong>Da sala:</strong> o nome da sala, os apelidos e avatares de
            quem entrou, os horários de entrada e da última atividade.
          </li>
          <li>
            <strong>Da festa:</strong> as músicas pedidas, a ordem da fila, as
            apresentações, as notas e as ofertas de bis.
          </li>
          <li>
            <strong>Dos vídeos:</strong> informações públicas do YouTube, como
            título, canal, miniatura e duração.
          </li>
          <li>
            <strong>Do acesso:</strong> um código aleatório que mantém seu
            aparelho conectado à sala.
          </li>
          <li>
            <strong>Dos avisos, só se você ativar:</strong> o endereço de
            notificação criado pelo navegador, as chaves dele e o seu idioma.
          </li>
          <li>
            <strong>Da segurança:</strong> o endereço IP é usado por pouco
            tempo, na memória do servidor, para limitar o excesso de acessos.
          </li>
        </ul>
      ),
    },
    {
      id: "uso",
      title: "Para que os dados são usados",
      content: (
        <p>
          Só para a festa funcionar: mostrar quem está na sala, organizar a
          fila, tocar os vídeos, somar as notas, enviar os avisos que você
          ativou e proteger o serviço contra abuso. O app não vende dados, não
          tem anúncios próprios e não usa ferramentas de análise de audiência.
        </p>
      ),
    },
    {
      id: "aparelho",
      title: "Cookies e dados no seu aparelho",
      content: (
        <>
          <p>
            O app grava cookies para manter você na sala, conectar a TV e
            proteger os envios contra fraude. Eles valem por até 24 horas.
          </p>
          <p>
            O navegador também guarda suas preferências, como idioma, tamanho do
            texto e dicas já vistas. Elas ficam no aparelho até você limpar os
            dados do site. Se você apagar os cookies durante a festa, perde o
            acesso àquela sala e precisa entrar de novo.
          </p>
        </>
      ),
    },
    {
      id: "compartilhamento",
      title: "Com quem os dados são compartilhados",
      content: (
        <ul>
          <li>
            <strong>Pessoas da sala:</strong> veem seu apelido, seu avatar, suas
            músicas, a nota das suas apresentações e os emojis e GIFs que você
            manda.
          </li>
          <li>
            <strong>YouTube (Google):</strong> recebe as buscas e carrega os
            vídeos, como explicado acima.
          </li>
          <li>
            <strong>GIPHY:</strong> quando você abre ou busca GIFs, o aparelho
            fala direto com o GIPHY, que recebe o texto da busca e o endereço
            IP. Veja a{" "}
            <External to={GIPHY_PRIVACY}>
              Política de Privacidade do GIPHY
            </External>
            .
          </li>
          <li>
            <strong>Serviço de avisos do navegador:</strong> se você ativar os
            avisos, eles passam pelo serviço do seu navegador, como os do
            Google, da Apple ou da Mozilla.
          </li>
          <li>
            <strong>Hospedagem e rede:</strong> os provedores que mantêm o site
            no ar podem processar dados técnicos, como o endereço IP.
          </li>
        </ul>
      ),
    },
    {
      id: "prazo",
      title: "Por quanto tempo",
      content: (
        <ul>
          <li>
            A sala fecha quando o anfitrião encerra ou depois de cerca de 2
            horas sem atividade. Cerca de 24 horas depois de fechar, ela é
            apagada do banco de dados com tudo o que tem dentro: apelidos,
            músicas, notas e avisos ativados.
          </li>
          <li>
            Informações de vídeos do YouTube guardadas fora das salas são
            atualizadas ou apagadas em até 30 dias.
          </li>
          <li>
            Se houver uma cópia de segurança do banco, ela pode manter esses
            dados por mais tempo, só para recuperar o serviço em caso de falha.
          </li>
        </ul>
      ),
    },
    {
      id: "direitos",
      title: "Seus direitos e como apagar seus dados",
      content: (
        <>
          <p>
            Você pode pedir para ver, corrigir ou apagar seus dados, como prevê
            a Lei Geral de Proteção de Dados (LGPD). Escreva para <Email /> com
            o código da sala e o apelido que você usou. Pedidos para apagar são
            atendidos em até 7 dias.
          </p>
          <p>
            Para parar de receber avisos, bloqueie as notificações do site nas
            configurações do navegador.
          </p>
        </>
      ),
    },
    {
      id: "termos",
      title: "Termos de uso",
      content: (
        <p>
          Ao usar o Karaoke Míque, você concorda com esta política e fica
          sujeito aos{" "}
          <External to={YOUTUBE_TERMS}>Termos de Serviço do YouTube</External>.
          Use um apelido que não ofenda ninguém e não tente atrapalhar a festa
          dos outros nem o funcionamento do serviço. Os vídeos pertencem a seus
          donos e podem sair do ar sem aviso.
        </p>
      ),
    },
    {
      id: "contato",
      title: "Mudanças e contato",
      content: (
        <p>
          Se esta política mudar, a nova versão aparece aqui com a data
          atualizada. Dúvidas ou reclamações sobre privacidade: <Email />.
        </p>
      ),
    },
  ],
};

const en: Policy = {
  updated: "Last updated: January 1, 2027",
  intro: (
    <>
      Karaoke Míque (KaraokeMique) doesn't ask for an account, an email or a
      password. This page explains what the app stores during the party, for how
      long, and who the data is shared with.
    </>
  ),
  sections: [
    {
      id: "youtube",
      title: "Use of YouTube",
      content: (
        <>
          <p>
            Karaoke Míque uses YouTube API Services to search for songs and play
            videos on the stage. By using the app, you also agree to the{" "}
            <External to={YOUTUBE_TERMS}>YouTube Terms of Service</External>.
            Google's handling of data is described in the{" "}
            <External to={GOOGLE_PRIVACY}>Google Privacy Policy</External>.
          </p>
          <ul>
            <li>
              <strong>Search:</strong> the text you type goes from our server to
              YouTube, without your nickname or your device's IP address.
            </li>
            <li>
              <strong>Videos and thumbnails:</strong> your device loads them
              directly from YouTube. YouTube therefore receives data such as
              your IP address and browser type, may use cookies and similar
              technologies, and may show ads.
            </li>
            <li>
              <strong>Your YouTube account:</strong> the app doesn't ask you to
              sign in with Google and doesn't access your account, history or
              playlists.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "dados",
      title: "What the app stores",
      content: (
        <ul>
          <li>
            <strong>Room:</strong> the room name, the nicknames and avatars of
            people who joined, and when they joined and were last active.
          </li>
          <li>
            <strong>Party:</strong> requested songs, line order, performances,
            scores and encore offers.
          </li>
          <li>
            <strong>Videos:</strong> public YouTube information, such as title,
            channel, thumbnail and duration.
          </li>
          <li>
            <strong>Access:</strong> a random code that keeps your device
            connected to the room.
          </li>
          <li>
            <strong>Notifications, only if you turn them on:</strong> the
            notification address created by your browser, its keys and your
            language.
          </li>
          <li>
            <strong>Security:</strong> your IP address is used briefly, in the
            server's memory, to limit excessive requests.
          </li>
        </ul>
      ),
    },
    {
      id: "uso",
      title: "What the data is used for",
      content: (
        <p>
          Only to run the party: show who is in the room, organize the line,
          play videos, add up scores, send the notifications you turned on and
          protect the service from abuse. The app doesn't sell data, has no ads
          of its own and doesn't use audience analytics tools.
        </p>
      ),
    },
    {
      id: "aparelho",
      title: "Cookies and data on your device",
      content: (
        <>
          <p>
            The app sets cookies to keep you in the room, connect the TV and
            protect submissions against forgery. They last up to 24 hours.
          </p>
          <p>
            Your browser also stores preferences such as language, text size and
            tips you've already seen. They stay on your device until you clear
            the site's data. If you delete the cookies during the party, you
            lose access to that room and need to join again.
          </p>
        </>
      ),
    },
    {
      id: "compartilhamento",
      title: "Who the data is shared with",
      content: (
        <ul>
          <li>
            <strong>People in the room:</strong> see your nickname, avatar,
            songs, performance scores, and the emojis and GIFs you send.
          </li>
          <li>
            <strong>YouTube (Google):</strong> receives searches and serves the
            videos, as explained above.
          </li>
          <li>
            <strong>GIPHY:</strong> when you open or search for GIFs, your
            device talks directly to GIPHY, which receives the search text and
            your IP address. See the{" "}
            <External to={GIPHY_PRIVACY}>GIPHY Privacy Policy</External>.
          </li>
          <li>
            <strong>Browser notification service:</strong> if you turn on
            notifications, they go through your browser's service, such as those
            run by Google, Apple or Mozilla.
          </li>
          <li>
            <strong>Hosting and network:</strong> the providers that keep the
            site online may process technical data, such as your IP address.
          </li>
        </ul>
      ),
    },
    {
      id: "prazo",
      title: "How long it is kept",
      content: (
        <ul>
          <li>
            A room closes when the host ends it or after about 2 hours without
            activity. About 24 hours after closing, it is deleted from the
            database with everything in it: nicknames, songs, scores and
            notification sign-ups.
          </li>
          <li>
            YouTube video information stored outside rooms is refreshed or
            deleted within 30 days.
          </li>
          <li>
            If there is a database backup, it may keep this data for longer,
            only to restore the service after a failure.
          </li>
        </ul>
      ),
    },
    {
      id: "direitos",
      title: "Your rights and deleting your data",
      content: (
        <>
          <p>
            You can ask to see, correct or delete your data, as provided by
            Brazil's data protection law (LGPD). Write to <Email /> with the
            room code and the nickname you used. Deletion requests are completed
            within 7 days.
          </p>
          <p>
            To stop receiving notifications, block them for this site in your
            browser settings.
          </p>
        </>
      ),
    },
    {
      id: "termos",
      title: "Terms of use",
      content: (
        <p>
          By using Karaoke Míque, you agree to this policy and to be bound by
          the <External to={YOUTUBE_TERMS}>YouTube Terms of Service</External>.
          Choose a nickname that doesn't offend anyone, and don't try to disrupt
          other people's parties or the service. Videos belong to their owners
          and may become unavailable without notice.
        </p>
      ),
    },
    {
      id: "contato",
      title: "Changes and contact",
      content: (
        <p>
          If this policy changes, the new version will appear here with an
          updated date. Privacy questions or complaints: <Email />.
        </p>
      ),
    },
  ],
};

export function Privacy() {
  const title = useRef<HTMLHeadingElement>(null);
  const policy = lang === "en" ? en : pt;
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    else document.getElementById(location.hash.slice(1))?.scrollIntoView();
    title.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="tutorial-shell privacy-page">
      <header className="tutorial-header">
        <Link to="/">
          <Icon name="arrow" />
          {tr("Voltar ao início")}
        </Link>
        <Brand />
        <LangToggle />
      </header>
      <main>
        <div className="tutorial-intro">
          <h1 ref={title} tabIndex={-1}>
            {tr("Política de privacidade")}
          </h1>
          <p>{policy.intro}</p>
          <p>
            <small>{policy.updated}</small>
          </p>
        </div>
        <div className="tutorial-layout">
          <nav aria-label={tr("Nesta página")}>
            <h2>{tr("Nesta página")}</h2>
            <ol>
              {policy.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <ol className="tutorial-steps">
            {policy.sections.map((s) => (
              <li key={s.id}>
                <section id={s.id} aria-labelledby={`title-${s.id}`}>
                  <h2 id={`title-${s.id}`}>{s.title}</h2>
                  {s.content}
                </section>
              </li>
            ))}
          </ol>
        </div>
      </main>
    </div>
  );
}
