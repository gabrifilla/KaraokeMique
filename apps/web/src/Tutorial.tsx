import { tr } from "./i18n";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icons";
import { Brand } from "./Branding";
import "./tutorial.css";

const steps = [
  {
    id: "preparar",
    title: tr("Separe as telas"),
    content: (
      <>
        <p>
          {tr(
            "Use uma TV ou um computador como palco e os celulares como controles. Um dos jogadores será o anfitrião, que organiza a sala.",
          )}
        </p>
        <ul>
          <li>{tr("Abra o endereço do Karaoke Míque em cada aparelho.")}</li>
          <li>
            {tr("Mantenha acesso à internet para carregar vídeos e GIFs.")}
          </li>
          <li>
            {tr(
              "Deixe o som da TV ou do computador ligado. Os celulares não precisam reproduzir a música.",
            )}
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "criar",
    title: tr("Ligue a TV e crie a festa de uma vez"),
    content: (
      <>
        <p>{tr("Quem vai organizar a festa começa pela TV:")}</p>
        <ol>
          <li>
            {tr(
              "Na TV ou no computador, abra o endereço do Karaoke Míque e escolha",
            )}{" "}
            <strong>{tr("Usar como palco")}</strong>
            {tr(". Aparece um QR code.")}
          </li>
          <li>
            {tr(
              "Aponte a câmera do seu celular para esse QR. O celular abre a tela de criar a festa.",
            )}
          </li>
          <li>
            {tr(
              "Informe seu apelido (e, se quiser, o nome da sala) e toque em",
            )}{" "}
            <strong>{tr("Criar minha sala")}</strong>
            {tr(". Pronto: a TV liga sozinha e você vira o anfitrião.")}
          </li>
        </ol>
        <p>
          {tr(
            "Guarde essa aba aberta no celular: é por ela que você controla o palco. Se você já tiver uma festa aberta, o celular pergunta qual delas mostrar na TV.",
          )}
        </p>
      </>
    ),
  },
  {
    id: "tv",
    title: tr("Sem câmera ou trocando de TV"),
    content: (
      <>
        <ol>
          <li>
            {tr("Crie a sala no celular em")}{" "}
            <strong>{tr("Criar uma sala")}</strong>.
          </li>
          <li>
            {tr("Na TV, abra o site e escolha")}{" "}
            <strong>{tr("Usar como palco")}</strong>
            {tr(". Ela mostra um número.")}
          </li>
          <li>
            {tr("No celular, toque em")} <strong>{tr("Ligar a TV")}</strong>
            {tr(", digite o número da TV e confirme.")}
          </li>
        </ol>
        <p>
          {tr(
            "Quando a TV liga, aparece nela um novo QR: esse serve para os convidados entrarem na sala.",
          )}
        </p>
        <p>
          {tr("Vai usar o próprio computador como palco? Na aba")}{" "}
          <strong>{tr("Palco")}</strong> {tr("do anfitrião, abra")}{" "}
          <strong>{tr("Ligar a TV")}</strong> {tr("e escolha")}{" "}
          <strong>{tr("Usar esta tela como palco")}</strong>.
        </p>
        <p className="tutorial-tip">
          {tr(
            "Para tirar as barras do navegador, use a opção de tela cheia da TV ou F11 no computador. Se aparecer",
          )}{" "}
          <strong>{tr("Ativar som e iniciar")}</strong>
          {tr(", faça esse primeiro toque na própria TV para liberar o áudio.")}
        </p>
      </>
    ),
  },
  {
    id: "entrar",
    title: tr("Chame os outros jogadores"),
    content: (
      <>
        <ol>
          <li>
            {tr(
              "Cada pessoa aponta a câmera do celular para o QR code que está no palco.",
            )}
          </li>
          <li>
            {tr("Informa seu apelido, escolhe um avatar e toca em")}{" "}
            <strong>{tr("Entrar na sala")}</strong>.
          </li>
        </ol>
        <p>
          {tr("Sem câmera? Na tela inicial, escolha")}{" "}
          <strong>{tr("Tenho um código")}</strong>{" "}
          {tr("e digite o código da sala, mostrado ao lado do QR no palco.")}
        </p>
        <p>
          {tr("Letras pequenas? Toque no botão")} <strong>{tr("Aa")}</strong>
          {tr(", no topo da tela, para aumentá-las naquele celular.")}
        </p>
      </>
    ),
  },
  {
    id: "musicas",
    title: tr("Escolha sua música"),
    content: (
      <>
        <ol>
          <li>
            {tr("No celular, entre em")} <strong>{tr("Buscar")}</strong>
            {tr(". A lista já traz ideias de músicas.")}
          </li>
          <li>
            {tr("Toque em")} <strong>{tr("Outras ideias")}</strong>{" "}
            {tr("para variar o tema, ou digite uma música/artista e toque em")}{" "}
            <strong>{tr("Buscar")}</strong>
            {tr(". Não precisa escrever “karaoke”: o sistema acrescenta isso.")}
          </li>
          <li>
            {tr("Confira o título e o canal e toque em")}{" "}
            <strong>{tr("Adicionar")}</strong>
            {tr(
              ". Um toque basta: a música já entra na fila. Se tocou sem querer, use",
            )}{" "}
            <strong>{tr("Desfazer")}</strong> {tr("no aviso que aparece.")}
          </li>
        </ol>
        <p>
          {tr("Depois de pesquisar,")} <strong>{tr("Ver sugestões")}</strong>{" "}
          {tr("volta às ideias. Em")} <strong>{tr("Minhas músicas")}</strong>{" "}
          {tr(
            "você consulta ou remove seus pedidos pendentes. O anfitrião encontra",
          )}{" "}
          <strong>{tr("Gerenciar músicas da sala")}</strong>{" "}
          {tr("na área Palco ou Gerenciar.")}
        </p>
      </>
    ),
  },
  {
    id: "cantar",
    title: tr("Acompanhe sua vez e solte a voz"),
    content: (
      <>
        <p>
          {tr("No topo da aba")} <strong>{tr("Sala")}</strong>
          {tr(
            ", um cartão mostra sempre o que fazer agora: escolher música, quantas músicas faltam antes da sua, quando você é o próximo e quando é a sua vez. A ordem de",
          )}{" "}
          <strong>{tr("Próximas vozes")}</strong>{" "}
          {tr(
            "também aparece na TV. Quem cantou menos canta antes e, entre os seus pedidos, sai primeiro o mais antigo.",
          )}
        </p>
        <p>
          {tr(
            "Pode bloquear o celular: sua música continua na fila. Com o app aberto, perto da sua vez o celular vibra (no iPhone, um toque leve) e toca um aviso curto. Tocando em",
          )}{" "}
          <strong>{tr("🔔 Me avise quando for minha vez")}</strong>{" "}
          {tr(
            "você recebe aviso até com a tela bloqueada. No iPhone, para os avisos funcionarem, adicione o site à Tela de Início (Compartilhar → Adicionar à Tela de Início).",
          )}
        </p>
        <p>
          {tr("Com o palco conectado e")}{" "}
          <strong>{tr("Tocar fila automaticamente")}</strong>{" "}
          {tr(
            "ativado, as músicas começam sem o anfitrião precisar iniciar uma por uma. O título e o nome de quem canta ficam no topo do palco.",
          )}
        </p>
        <p>
          {tr(
            "Se chegar alguém que cantou menos, essa pessoa pode passar na sua frente. E pedir várias músicas não garante cantar várias seguidas.",
          )}{" "}
          {tr(
            "Depois de 30 minutos sem cantar, sua prioridade fica garantida: ninguém que cantou há menos tempo passa na sua frente, e quem espera há mais tempo vai antes.",
          )}
        </p>
      </>
    ),
  },
  {
    id: "votar",
    title: tr("Vote, veja a nota e entenda o bis"),
    content: (
      <>
        <ol>
          <li>
            {tr("Nos")} <strong>{tr("últimos 20 segundos")}</strong>{" "}
            {tr("da música, a votação abre nos celulares.")}
          </li>
          <li>
            {tr("Toque numa nota de")} <strong>{tr("0 a 10")}</strong>
            {tr(
              ": um toque já vota. Mudou de ideia? Toque em outra nota; seu voto é trocado e conta uma vez só. A votação fica aberta até",
            )}{" "}
            <strong>{tr("dez segundos")}</strong>{" "}
            {tr(
              "depois do fim da música; se todos já tiverem votado, a nota sai poucos segundos depois.",
            )}
          </li>
          <li>
            {tr(
              "Acompanhe a revelação da média no palco, com a reação do mascote. Quem está cantando não vota em si.",
            )}
          </li>
        </ol>
        <p>
          {tr(
            "Se todos os votos recebidos forem 10, com pelo menos dois votos e uma música sua já na fila, você pode receber uma oferta de bis. Toque em",
          )}{" "}
          <strong>{tr("Quero um bis!")}</strong>{" "}
          {tr("para promover esse pedido ou em")}{" "}
          <strong>{tr("Agora não")}</strong> {tr("para manter a ordem normal.")}
        </p>
        <p className="tutorial-tip">
          {tr("Depois de usar um bis, precisam ser concluídas")}{" "}
          <strong>{tr("quatro músicas")}</strong>{" "}
          {tr(
            "para você poder ganhar outra prioridade com uma nova nota perfeita. O próprio bis, músicas puladas e canceladas não contam. Se ninguém votar, a apresentação fica sem nota e a festa continua.",
          )}
        </p>
      </>
    ),
  },
  {
    id: "reagir",
    title: tr("Mande energia com emojis e GIFs"),
    content: (
      <>
        <p>
          {tr("Na aba")} <strong>{tr("Sala")}</strong>
          {tr(
            ", toque em um emoji para mandá-lo ao palco. Ele aparece sobre a apresentação e desaparece sozinho.",
          )}
        </p>
        <ol>
          <li>
            {tr("Em")} <strong>{tr("GIFs da galera")}</strong>
            {tr(", toque em")} <strong>{tr("Buscar um GIF")}</strong> {tr("ou")}{" "}
            <strong>{tr("Expandir GIFs")}</strong>.
          </li>
          <li>
            {tr("Digite uma reação, toque em")}{" "}
            <strong>{tr("Buscar GIFs")}</strong>{" "}
            {tr("e escolha uma imagem para enviá-la.")}
          </li>
          <li>
            {tr("Use")} <strong>{tr("Minimizar GIFs")}</strong>{" "}
            {tr("para recolher a busca e deixar o celular mais limpo.")}
          </li>
        </ol>
        <p>
          {tr("Cada pessoa pode mandar até")}{" "}
          <strong>{tr("2 GIFs por música")}</strong>
          {tr(
            ". O GIF aparece na lateral do palco com o nome de quem enviou. A confirmação de envio é um aviso discreto no topo do celular. O anfitrião pode desativar reações ou GIFs.",
          )}
        </p>
      </>
    ),
  },
  {
    id: "anfitriao",
    title: tr("Organize a festa pelo celular"),
    content: (
      <>
        <p>
          {tr("Na aba")} <strong>{tr("Palco")}</strong>
          {tr(", o anfitrião pode:")}
        </p>
        <ul>
          <li>{tr("Ativar ou desativar o avanço automático da fila.")}</li>
          <li>{tr("Preparar, pausar ou retomar uma apresentação.")}</li>
          <li>
            <strong>{tr("Pular música")}</strong> {tr("ou")}{" "}
            <strong>{tr("Cancelar por falha")}</strong>
            {tr(
              ". O cancelamento técnico devolve um turno que já tenha sido consumido; pular uma música iniciada mantém esse turno.",
            )}
          </li>
          <li>
            {tr(
              "Ajustar o som da revelação, permitir reações/GIFs e mudar o tamanho do GIF na TV.",
            )}
          </li>
          <li>
            {tr("Ligar ou trocar a TV em")} <strong>{tr("Ligar a TV")}</strong>
            {tr(". Uma TV nova substitui o palco anterior.")}
          </li>
        </ul>
        <p>
          {tr("Na aba")} <strong>{tr("Gerenciar")}</strong>
          {tr(
            ", pode permitir novas entradas, remover participantes ou transferir o comando da sala. A TV fica somente com a apresentação; os ajustes ficam no celular.",
          )}
        </p>
      </>
    ),
  },
  {
    id: "encerrar",
    title: tr("Retome se precisar e encerre no final"),
    content: (
      <>
        <p>
          {tr(
            "Se a conexão cair, aguarde a reconexão usando o mesmo navegador. Evite limpar os dados do navegador durante a festa, pois eles guardam seu acesso à sala.",
          )}
        </p>
        <p>
          {tr(
            "Se o palco entrar em recuperação, o anfitrião deve reconectar ou parear a TV e usar",
          )}{" "}
          <strong>{tr("Iniciar / retomar")}</strong>
          {tr(
            ". Se um vídeo não funcionar, pode cancelar por falha e escolher outro.",
          )}
        </p>
        <p>
          {tr("Ao terminar, entre em")}{" "}
          <strong>{tr("Gerenciar → Encerrar sala → Confirmar")}</strong>
          {tr(". Para rever as apresentações, use")}{" "}
          <strong>{tr("Ver os shows da noite")}</strong>
          {tr(
            ". O resumo fica disponível por até 24 horas após o encerramento.",
          )}
        </p>
      </>
    ),
  },
];

const top = () => window.scrollTo({ top: 0, behavior: "instant" });
export function Tutorial() {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    top();
    title.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="tutorial-shell">
      <header className="tutorial-header">
        <Link to="/" onClick={top}>
          <Icon name="arrow" />
          {tr("Voltar ao início")}
        </Link>
        <Brand />
      </header>
      <main>
        <div className="tutorial-intro">
          <h1 ref={title} tabIndex={-1}>
            {tr("Da primeira sala")}
            <br />
            {tr("ao último bis.")}
          </h1>
          <p>
            {tr(
              "Como colocar a festa na TV e entrar pelo celular. Siga do começo ou pule direto para a parte em que você travou.",
            )}
          </p>
          <p>
            {tr("Prefere ver na prática? Dentro da sala, toque em")}{" "}
            <strong>{tr("Tutorial")}</strong>
            {tr(", no topo da tela, e o mascote te guia pelos botões.")}
          </p>
        </div>
        <div className="tutorial-layout">
          <nav aria-label={tr("Etapas do tutorial")}>
            <h2>{tr("Por onde começar?")}</h2>
            <ol>
              {steps.map((step) => (
                <li key={step.id}>
                  <a href={`#${step.id}`}>{step.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            <ol className="tutorial-steps">
              {steps.map((step, i) => (
                <li key={step.id}>
                  <section id={step.id} aria-labelledby={`title-${step.id}`}>
                    <h2 id={`title-${step.id}`}>
                      <span aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {step.title}
                    </h2>
                    {step.content}
                  </section>
                </li>
              ))}
            </ol>
            <section className="tutorial-help" aria-label={tr("Ajuda rápida")}>
              <h2>{tr("Algo ainda não funcionou?")}</h2>
              <details>
                <summary>{tr("O celular não abre a sala")}</summary>
                <p>
                  {tr(
                    "Confira a conexão com a internet, o endereço do site e o código da sala. Peça ao anfitrião para conferir se a sala continua aceitando novas pessoas.",
                  )}
                </p>
              </details>
              <details>
                <summary>{tr("O vídeo não toca ou está sem som")}</summary>
                <p>
                  {tr(
                    "Confira a internet, o volume e se o navegador pede um primeiro toque para liberar o áudio. Use o endereço configurado para o sistema. Se o vídeo tiver restrição, o anfitrião pode cancelar por falha e pedir outro.",
                  )}
                </p>
              </details>
              <details>
                <summary>
                  {tr("A busca ou os GIFs estão indisponíveis")}
                </summary>
                <p>
                  {tr(
                    "O serviço pode estar sem conexão ou temporariamente indisponível. Tente novamente mais tarde. As músicas já na fila continuam na sala; se os GIFs falharem, você ainda pode usar emojis quando as reações estiverem permitidas.",
                  )}
                </p>
              </details>
            </section>
            <section className="tutorial-ready">
              <h2>{tr("Agora é só soltar a voz.")}</h2>
              <div className="actions">
                <Link className="button" to="/rooms/new" onClick={top}>
                  {tr("Criar uma sala")}
                  <Icon name="arrow" />
                </Link>
                <Link className="button secondary" to="/join" onClick={top}>
                  {tr("Tenho um código")}
                </Link>
              </div>
              <Link to="/" onClick={top}>
                {tr("Voltar ao início")}
              </Link>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
