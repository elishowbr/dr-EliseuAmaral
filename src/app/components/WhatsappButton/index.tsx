import Image from "next/image";
import { useEffect, useState } from "react";
import { FloatingLink } from "./styles";
import { WHATSAPP_URL } from "@/app/lib/contact";

export function WhatsappButton() {
  const [isVisible, setVisible] = useState(false);

  // Só aparece depois da abertura, que já tem o botão de agendar.
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!isVisible) return null;

  return (
    <FloatingLink href={WHATSAPP_URL} target="_blank" rel="noopener">
      <Image src="/icons/whatsapp.svg" alt="" width={24} height={24} />
      Agendar
    </FloatingLink>
  );
}
