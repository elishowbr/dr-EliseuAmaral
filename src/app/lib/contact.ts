// O wa.me exige o número completo, com o código do país (55).
const WHATSAPP_NUMBER = "5585988989216";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = whatsappUrl("Olá, Dr. Eliseu! Gostaria de marcar uma consulta.");

export const OPENING_HOURS = "Segunda a sexta, das 14h às 21h. Sábado, o dia todo.";
