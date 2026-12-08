export interface DuaMessagePayload {
  guestName: string;
  note?: string;
  brideName?: string;
  groomName?: string;
}

export function buildWhatsAppDuaUrl(
  whatsappNumber: string,
  payload: DuaMessagePayload
): string {
  const sanitizedNumber = whatsappNumber.replace(/[^\d]/g, "");
  const name = payload.guestName.trim() || "Well-wisher";
  const brideName = payload.brideName?.trim() || "Hira Faran";
  const groomName = payload.groomName?.trim() || "Abdul Rafay Abbasi";
  const rawMsg =
    payload.note?.trim() ||
    "BarakAllahu lakuma wa baraka 'alaykuma wa jama'a baynakuma fi khayr.";
  const cleanMsg = rawMsg.replace(/\*/g, "").replace(/\s*\r?\n+\s*/g, " ");

  const text = [
    "Assalamu Alaikum,",
    "",
    `Sending my heartfelt congratulations and warmest wishes to ${brideName} & ${groomName} on their blessed Nikkah.`,
    "",
    `*"${cleanMsg}"*`,
    "",
    "With warm regards and prayers,",
    name,
  ].join("\n");

  return `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(text)}`;
}
