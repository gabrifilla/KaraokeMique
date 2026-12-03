import { tr } from "./i18n";
import { Icon } from "./Icons";

export function PartyPreview() {
  return (
    <figure
      className="party-preview"
      aria-label={tr("Prévia ilustrativa de uma sala de karaokê")}
    >
      <div className="preview-header">
        <span className="preview-room">{tr("Sábado com a galera")}</span>
        <span className="preview-live">
          <i /> {tr("A festa tá on")}
        </span>
      </div>
      <div className="preview-stage">
        <div className="preview-stage-copy">
          <span className="preview-badge">
            <Icon name="mic" /> {tr("O palco é seu")}
          </span>
          <h2>
            {tr("Solta a voz,")}
            <br />
            <em>{tr("pede Bis.")}</em>
          </h2>
          <span className="preview-wave" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: `${[12, 22, 34, 18, 42, 28, 50, 32, 20][i % 9]}px`,
                }}
              />
            ))}
          </span>
        </div>
        <img
          src="/mascot/v3/welcome.webp"
          alt={tr("Mascote microfone pronto para a festa")}
        />
        <span className="preview-spark spark-one" aria-hidden="true">
          ✦
        </span>
        <span className="preview-spark spark-two" aria-hidden="true">
          ✦
        </span>
      </div>
      <div className="preview-queue">
        <div className="preview-queue-title">
          <span>{tr("Próximas vozes")}</span>
          <span>{tr("Todo mundo tem sua vez")}</span>
        </div>
        <div className="preview-track">
          <span className="preview-position">01</span>
          <span className="preview-cover">
            <Icon name="music" />
          </span>
          <div>
            <strong>{tr("Sua música favorita")}</strong>
            <small>{tr("Você é o próximo!")}</small>
          </div>
          <span className="preview-turn">{tr("Sua vez")}</span>
        </div>
        <div className="preview-track">
          <span className="preview-position">02</span>
          <span className="preview-cover alternate">
            <Icon name="music" />
          </span>
          <div>
            <strong>{tr("Mais um hit da noite")}</strong>
            <small>{tr("Marina")}</small>
          </div>
          <span className="preview-duration">{tr("Na fila")}</span>
        </div>
      </div>
      <div
        className="preview-reactions"
        aria-label={tr("Reações ilustrativas")}
      >
        <span>👏</span>
        <span>🔥</span>
        <span>💜</span>
        <span>🎉</span>
        <p>
          {tr("Quem assiste também")}
          <br />
          {tr("faz parte do show.")}
        </p>
      </div>
      <figcaption>
        {tr("Prévia ilustrativa · a sua sala vai ter a cara da sua galera.")}
      </figcaption>
    </figure>
  );
}
