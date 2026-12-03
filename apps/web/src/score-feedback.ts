import { tr } from "./i18n";
export const SCORE_REVEAL_MS = 2600;
export const NO_SCORE_REVEAL_MS = 900;
export type ScoreMood = "confused" | "encouraging" | "groove" | "celebration";
const lines = {
  confused: [
    tr("Ué, cadê os jurados? Ninguém votou, mas seu show merece aplausos!"),
    tr("A plateia esqueceu o botão. Eu não esqueci do seu show!"),
    tr("Sem notas? Vou mandar um abraço no lugar. Bora cantar mais uma!"),
    tr("A galera cantou junto e esqueceu de votar. Isso também é sucesso!"),
    tr("Os jurados foram buscar um salgadinho. Seu talento continua aqui!"),
    tr("Não veio nota, mas veio história boa pra contar. Valeu o show!"),
    tr("Meu botão de aplausos tá funcionando. Palmas pra quem soltou a voz!"),
  ],
  encouraging: [
    tr("A nota foi tímida. Sua coragem, nem um pouco. Bora pra próxima!"),
    tr("O palco já é seu. A próxima pode ser o seu maior hit!"),
    tr("Quem solta a voz já ganha meu respeito. Mais uma?"),
    tr("Esse foi o aquecimento. O próximo refrão já tá torcendo por você!"),
    tr("A nota cabe na tela. A sua coragem merece um palco inteiro!"),
    tr("Todo grande show começa com alguém dizendo: vou tentar. Você foi lá!"),
    tr("O importante é sair do sofá e entrar no refrão. Missão cumprida!"),
  ],
  groove: [
    tr("O chuveiro perdeu seu maior talento. Hoje o palco é seu!"),
    tr("Já dá pra trocar o shampoo pelo microfone. Mandou bem!"),
    tr("Tem ritmo, tem coragem e tem plateia querendo mais!"),
    tr("O controle remoto virou microfone de reserva. A festa pegou!"),
    tr("Se cantar assim no banho, a conta de água vai virar ingresso!"),
    tr("Já tem fã na sala. Pode começar a ensaiar o autógrafo!"),
    tr("Essa entrou pra playlist dos bons momentos. Mandou bem demais!"),
  ],
  celebration: [
    tr("Alguém avisa a gravadora que o show já começou!"),
    tr("Essa voz merece palco, luz e mais uma rodada de aplausos!"),
    tr("O microfone tá se achando depois desse show!"),
    tr("Eu vim trabalhar de microfone e acabei virando fã!"),
    tr("O refrão terminou, mas o arrepio pediu pra ficar!"),
    tr("Segura essa voz, que a sala ficou pequena pro tamanho do show!"),
    tr("Se isso foi só uma palhinha, imagina a turnê!"),
  ],
  perfect: [
    tr("DEZ! O vizinho já está pedindo ingresso pro próximo show!"),
    tr("Nota dez! Até o meu cabo arrepiou. Que espetáculo!"),
    tr("Pode preparar o camarim. Nasceu uma estrela nessa sala!"),
    tr("DEZ redondinho! Essa voz acabou de ganhar um lugar no meu coração!"),
    tr("Nota máxima! A sala virou estádio e eu tô na primeira fila!"),
    tr("Dez na tela, confete imaginário no teto. Que show foi esse!"),
    tr("Perfeição na nota e alegria no refrão. Pode pedir seu bis!"),
  ],
};
export function scoreFeedback(average: number | null, id: string) {
  const mood: ScoreMood =
    average === null
      ? "confused"
      : average < 6
        ? "encouraging"
        : average < 8.5
          ? "groove"
          : "celebration";
  const options = average === 10 ? lines.perfect : lines[mood];
  let seed = 0;
  for (const char of id) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  return { mood, phrase: options[seed % options.length] };
}
export function animatedScore(average: number, elapsed: number) {
  const progress = Math.max(0, Math.min(1, elapsed / SCORE_REVEAL_MS));
  return progress === 1
    ? average
    : Math.floor(average * (1 - (1 - progress) ** 3) * 10) / 10;
}
