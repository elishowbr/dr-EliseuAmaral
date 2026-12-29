import { ContactSection } from "./styles";
import { ButtonLink, TextLink } from "../ui";
import { OPENING_HOURS, WHATSAPP_URL } from "@/app/lib/contact";

const MAPS_URL = "https://www.google.com/maps?ll=-3.713843,-38.560541&z=16&t=m&hl=pt-BR&gl=BR&mapclient=embed&q=R.+Cruzeiro+do+Sul,+321+-+Álvaro+Weyne+Fortaleza+-+CE+60335-190";

export function Contact() {
  return (
    <ContactSection id="contact">
      <div className="talk">
        <h2>Vamos conversar?</h2>
        <address>
          <a href="tel:+5585988989216">(85) 98898-9216</a>
          <a href="tel:+5585988994048">(85) 98899-4048</a>
          <a href="mailto:eliseu.mrl@gmail.com">eliseu.mrl@gmail.com</a>
        </address>
        <p>{OPENING_HOURS} Confirme o seu horário pelo WhatsApp antes de vir.</p>
        <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener" $variant="light">
          Agendar pelo WhatsApp
        </ButtonLink>
      </div>

      <div className="place">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.4397166374774!2d-38.56311612543921!3d-3.713837743097371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c749f25007976d%3A0x43b07087dd3d9828!2sR.%20Cruzeiro%20do%20Sul%2C%20321%20-%20%C3%81lvaro%20Weyne%2C%20Fortaleza%20-%20CE%2C%2060335-190!5e0!3m2!1spt-BR!2sbr!4v1739377731500!5m2!1spt-BR!2sbr"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa do consultório"
        />
        <div className="placeText">
          <p>
            Rua Cruzeiro do Sul, 321
            <br />
            Álvaro Weyne, Fortaleza
          </p>
          <TextLink href={MAPS_URL} target="_blank" rel="noopener">Como chegar</TextLink>
        </div>
      </div>
    </ContactSection>
  );
}
