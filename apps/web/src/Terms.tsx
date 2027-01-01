import { Link } from "react-router-dom";
import {
  Email,
  External,
  LegalPage,
  YOUTUBE_TERMS,
  type LegalText,
} from "./LegalPage";

// Cada idioma fica inteiro aqui. Mudou um, mude o outro.
const pt: LegalText = {
  updated: "Última atualização: 1º de janeiro de 2027",
  intro: (
    <>
      Estas são as regras para usar o Karaoke Míque (KaraokeMique), um karaokê
      para festas que toca vídeos do YouTube. Ao criar uma sala, entrar em uma
      ou usar o palco, você concorda com elas.
    </>
  ),
  sections: [
    {
      id: "youtube",
      title: "Termos do YouTube",
      content: (
        <p>
          O Karaoke Míque usa os Serviços de API do YouTube (YouTube API
          Services). Ao usar o app, você concorda em cumprir os{" "}
          <External to={YOUTUBE_TERMS}>Termos de Serviço do YouTube</External>.
          O app não é do YouTube nem do Google e não é patrocinado por eles.
        </p>
      ),
    },
    {
      id: "servico",
      title: "O que o app faz",
      content: (
        <p>
          O app organiza a fila, toca os vídeos no player do YouTube e recebe
          notas, emojis e GIFs. Ele não hospeda, não baixa e não grava os
          vídeos. Também não grava a sua voz.
        </p>
      ),
    },
    {
      id: "regras",
      title: "Regras de uso",
      content: (
        <ul>
          <li>Use apelidos, nomes de sala e GIFs que respeitem as pessoas.</li>
          <li>
            Não tente entrar em salas sem convite, derrubar o serviço, burlar
            limites ou atrapalhar a festa dos outros.
          </li>
          <li>
            Não use o app para copiar ou baixar vídeos, nem para bloquear
            anúncios ou outras partes do player do YouTube.
          </li>
          <li>
            O anfitrião controla a sala e pode remover músicas e participantes.
          </li>
        </ul>
      ),
    },
    {
      id: "conteudo",
      title: "Vídeos, músicas e GIFs",
      content: (
        <p>
          Vídeos e músicas pertencem aos seus donos e podem sair do ar sem
          aviso. Os GIFs vêm do GIPHY e seguem os termos do GIPHY. Se for usar o
          app fora de uma festa particular, confira antes se você precisa de
          autorização para tocar as músicas em público.
        </p>
      ),
    },
    {
      id: "privacidade",
      title: "Privacidade",
      content: (
        <p>
          A <Link to="/privacidade">Política de privacidade</Link> explica quais
          dados o app usa, por quanto tempo e como pedir para apagar.
        </p>
      ),
    },
    {
      id: "disponibilidade",
      title: "Disponibilidade e responsabilidade",
      content: (
        <p>
          O app é oferecido como está e pode falhar, mudar ou sair do ar,
          inclusive quando o YouTube ou o GIPHY estiverem indisponíveis. Nada
          nestes termos tira os direitos que a lei garante a você.
        </p>
      ),
    },
    {
      id: "contato",
      title: "Mudanças e contato",
      content: (
        <p>
          Se estes termos mudarem, a nova versão aparece aqui com a data
          atualizada. Dúvidas: <Email />.
        </p>
      ),
    },
  ],
};

const en: LegalText = {
  updated: "Last updated: January 1, 2027",
  intro: (
    <>
      These are the rules for using Karaoke Míque (KaraokeMique), a party
      karaoke app that plays YouTube videos. By creating a room, joining one or
      using the stage, you agree to them.
    </>
  ),
  sections: [
    {
      id: "youtube",
      title: "YouTube Terms of Service",
      content: (
        <p>
          Karaoke Míque uses YouTube API Services. By using the app, you agree
          to be bound by the{" "}
          <External to={YOUTUBE_TERMS}>YouTube Terms of Service</External>. The
          app is not owned or sponsored by YouTube or Google.
        </p>
      ),
    },
    {
      id: "servico",
      title: "What the app does",
      content: (
        <p>
          The app organizes the line, plays videos in the YouTube player and
          collects scores, emojis and GIFs. It doesn't host, download or record
          videos. It doesn't record your voice either.
        </p>
      ),
    },
    {
      id: "regras",
      title: "Rules of use",
      content: (
        <ul>
          <li>Use nicknames, room names and GIFs that respect others.</li>
          <li>
            Don't try to enter rooms without an invitation, take down the
            service, get around limits or disrupt other people's parties.
          </li>
          <li>
            Don't use the app to copy or download videos, or to block ads or
            other parts of the YouTube player.
          </li>
          <li>The host controls the room and can remove songs and people.</li>
        </ul>
      ),
    },
    {
      id: "conteudo",
      title: "Videos, songs and GIFs",
      content: (
        <p>
          Videos and songs belong to their owners and may become unavailable
          without notice. GIFs come from GIPHY and are subject to the GIPHY
          terms. If you use the app outside a private party, check first whether
          you need permission to play the songs in public.
        </p>
      ),
    },
    {
      id: "privacidade",
      title: "Privacy",
      content: (
        <p>
          The <Link to="/privacidade">Privacy policy</Link> explains what data
          the app uses, for how long, and how to ask for it to be deleted.
        </p>
      ),
    },
    {
      id: "disponibilidade",
      title: "Availability and liability",
      content: (
        <p>
          The app is provided as is and may fail, change or go offline,
          including when YouTube or GIPHY is unavailable. Nothing in these terms
          takes away rights the law gives you.
        </p>
      ),
    },
    {
      id: "contato",
      title: "Changes and contact",
      content: (
        <p>
          If these terms change, the new version will appear here with an
          updated date. Questions: <Email />.
        </p>
      ),
    },
  ],
};

export const Terms = () => <LegalPage title="Termos de uso" pt={pt} en={en} />;
