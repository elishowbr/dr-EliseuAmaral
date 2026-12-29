import { FaqSection } from "./styles";
import { TextLink } from "../ui";
import { WHATSAPP_URL } from "@/app/lib/contact";

const questions = [
  {
    question: "Colocar implante dói?",
    answer:
      "A cirurgia é feita com anestesia local, para você não sentir dor na hora. Nos dias seguintes é comum ter inchaço e algum desconforto, que costumam ser controlados com os remédios e os cuidados que eu passo na consulta.",
  },
  {
    question: "Quanto tempo leva um tratamento com implante?",
    answer:
      "Depende do caso. Em geral, o implante leva alguns meses para se firmar no osso, e só depois vem a coroa definitiva. Na avaliação eu digo as etapas e o prazo previsto para você.",
  },
  {
    question: "Quem pode colocar implante?",
    answer:
      "Muitos adultos que perderam um ou mais dentes podem. Na avaliação eu vejo a saúde da gengiva, a quantidade de osso e condições como diabetes sem controle e cigarro. Conte na consulta quais remédios você usa.",
  },
  {
    question: "Tenho medo de dentista. E agora?",
    answer:
      "É mais comum do que parece. Avise já na mensagem. A primeira consulta pode ser só uma conversa, e você pode pedir uma pausa a qualquer momento.",
  },
  {
    question: "Quais são os horários de atendimento?",
    answer:
      "De segunda a sexta, das 14h às 21h, e no sábado o dia todo. O horário pode variar, então confirme o seu pelo WhatsApp antes de vir.",
  },
];

export function Faq() {
  return (
    <FaqSection id="duvidas">
      <div className="faqIntro">
        <h2>Dúvidas frequentes</h2>
        <p>
          Não achou a sua? <TextLink href={WHATSAPP_URL} target="_blank" rel="noopener">Pergunte pelo WhatsApp</TextLink>.
        </p>
      </div>

      <div className="faqList">
        {questions.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </FaqSection>
  );
}
