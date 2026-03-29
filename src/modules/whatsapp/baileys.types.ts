export interface BaileysTextMessageEvent {
  key?: {
    remoteJid?: string | null;
    remoteJidAlt?: string | null;
    id?: string | null;
    fromMe?: boolean | null;
  };
  message?: {
    conversation?: string | null;
    extendedTextMessage?: {
      text?: string | null;
    } | null;
  } | null;
  pushName?: string | null;
}
