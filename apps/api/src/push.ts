import webpush from "web-push";
import type { Room } from "../../../packages/contracts/src/index.js";
import {
  active,
  canVote,
  forecast,
  votingOpen,
} from "../../../packages/domain/src/index.js";
import type { Store } from "./store.js";
import { isLang, translate } from "../../../packages/i18n/src/index.js";

export interface PushMessage {
  personId: string;
  /** Identifica o aviso: cada um vai uma única vez por pessoa. */
  key: string;
  /** Textos em português (chaves de tradução) e as partes variáveis. */
  title: string;
  body: string;
  bodyArgs: string[];
}

const PLAYBACK = ["PREPARING", "PLAYING", "PAUSED"];

/** Quem deve receber aviso agora: é a vez, é o próximo ou pode votar. */
export function pushTargets(room: Room, now: number): PushMessage[] {
  if (room.state === "CLOSED") return [];
  const out: PushMessage[] = [];
  const p = room.current;
  const song = (id?: string) => room.songs.find((s) => s.id === id)?.video;
  if (p && PLAYBACK.includes(room.state)) {
    out.push({
      personId: p.singerId,
      key: `turn:${p.id}`,
      title: "🎤 É a sua vez!",
      body: "Pegue o microfone: {0} vai começar.",
      bodyArgs: [song(p.songId)?.title ?? "🎤"],
    });
    const next = forecast(room, now)[0];
    if (next && next.personId !== p.singerId)
      out.push({
        personId: next.personId,
        key: `next:${p.id}`,
        title: "⏭️ Você é o próximo!",
        body: "Fique perto do microfone. Depois desta música é você com {0}.",
        bodyArgs: [next.video.title],
      });
  }
  if (p && votingOpen(room, now)) {
    const singer = room.people.find((x) => x.id === p.singerId)?.name;
    for (const person of room.people)
      if (
        active(person, now) &&
        person.id !== p.singerId &&
        p.round?.votes[person.id] === undefined &&
        canVote(room, person.id, now)
      )
        out.push({
          personId: person.id,
          key: `vote:${p.id}`,
          title: "⭐ Hora de dar a nota!",
          body: "{0} merece quanto? Toque para votar.",
          bodyArgs: [singer ?? "🎤"],
        });
  }
  return out;
}

/** Remove aspas e espaços que costumam vir junto ao colar a chave. */
const clean = (value?: string) =>
  (value || "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .trim();

/**
 * Lê as chaves VAPID. Valor inválido nunca derruba o servidor: os avisos push
 * ficam desligados e o motivo vai para o log.
 */
export function vapidConfig(env: NodeJS.ProcessEnv) {
  const publicKey = clean(env.VAPID_PUBLIC_KEY);
  const privateKey = clean(env.VAPID_PRIVATE_KEY);
  if (!publicKey && !privateKey) return { enabled: false as const };
  let subject = clean(env.VAPID_SUBJECT) || "mailto:karaoke@example.invalid";
  // Só o e-mail, sem "mailto:": completa em vez de falhar.
  if (/^[^\s@:/]+@[^\s@]+$/.test(subject)) subject = `mailto:${subject}`;
  try {
    webpush.setVapidDetails(subject, publicKey, privateKey);
    return { enabled: true as const, publicKey };
  } catch (e) {
    return {
      enabled: false as const,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}
const config = vapidConfig(process.env);
if ("error" in config && config.error)
  console.error(
    JSON.stringify({
      event: "push_disabled",
      reason:
        "VAPID_PUBLIC_KEY/VAPID_PRIVATE_KEY/VAPID_SUBJECT inválidos; avisos push desligados.",
      detail: config.error,
    }),
  );
export const pushEnabled = config.enabled;
export const pushPublicKey = config.enabled ? config.publicKey : null;

const lang = (value: unknown) => (isLang(value) ? value : "pt");
const sent = new Map<string, number>();
function firstTime(key: string, now: number) {
  if (sent.has(key)) return false;
  if (sent.size > 20000)
    for (const [k, at] of sent) if (now - at > 3600000) sent.delete(k);
  sent.set(key, now);
  return true;
}

export async function notifyRoom(store: Store, room: Room, now = Date.now()) {
  if (!pushEnabled) return;
  for (const message of pushTargets(room, now)) {
    if (!firstTime(`${room.id}:${message.key}:${message.personId}`, now))
      continue;
    const subs = await store.pool.query(
      "SELECT endpoint,p256dh,auth,lang FROM push_subscriptions WHERE room_id=$1 AND person_id=$2",
      [room.id, message.personId],
    );
    for (const sub of subs.rows)
      await webpush
        .sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          JSON.stringify({
            title: translate(lang(sub.lang), message.title),
            body: translate(lang(sub.lang), message.body, ...message.bodyArgs),
            url: `/r/${room.id}`,
            tag: message.key,
          }),
          { TTL: 120, urgency: "high" },
        )
        .catch(async (e: { statusCode?: number }) => {
          // Inscrição cancelada no aparelho: não tenta de novo.
          if (e.statusCode === 404 || e.statusCode === 410)
            await store.pool.query(
              "DELETE FROM push_subscriptions WHERE endpoint=$1",
              [sub.endpoint],
            );
        });
  }
}
