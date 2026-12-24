// O wa.me exige o número completo, com o código do país (55).
const WHATSAPP_NUMBER = "5585988989216";
const WHATSAPP_MESSAGE = "Olá! Gostaria de agendar uma avaliação!";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
