export interface IncomingWhatsappWebhook {
  phoneNumber: string;
  text: string;
  messageId?: string | null;
}

export interface OutgoingWhatsappReply {
  reply: string;
}
