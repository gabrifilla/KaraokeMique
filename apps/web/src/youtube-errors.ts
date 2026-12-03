import { tr } from "./i18n";
export function youtubeErrorMessage(code: unknown, hostname: string) {
  const suffix = typeof code === "number" ? tr(" (YouTube {0})", code) : "";
  if (code === 2)
    return tr(
      "O player recebeu um identificador de vídeo inválido{0}. Cancele por falha e adicione a música novamente.",
      suffix,
    );
  if (code === 5)
    return tr(
      "O navegador não conseguiu reproduzir o vídeo{0}. Recarregue o palco ou teste outro navegador.",
      suffix,
    );
  if (code === 100)
    return tr(
      "Este vídeo foi removido, está privado ou não foi encontrado{0}. O anfitrião pode cancelar por falha e escolher outro.",
      suffix,
    );
  if (code === 153)
    return tr(
      "O YouTube não identificou a origem do palco{0}. Abra o endereço configurado da aplicação e confira se o navegador permite enviar Referer.",
      suffix,
    );
  if (code === 101 || code === 150) {
    const ipAddress =
      /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.startsWith("[");
    return ipAddress
      ? tr(
          "O YouTube recusou a reprodução incorporada{0}. Isso pode acontecer ao acessar por IP; abra o endereço com nome configurado para a rede local.",
          suffix,
        )
      : tr(
          "O YouTube recusou a reprodução incorporada deste vídeo{0}. O anfitrião pode cancelar por falha e escolher outro.",
          suffix,
        );
  }
  return tr(
    "O player do YouTube encontrou uma falha{0}. Verifique a conexão; o anfitrião pode cancelar por falha e tentar novamente.",
    suffix,
  );
}
