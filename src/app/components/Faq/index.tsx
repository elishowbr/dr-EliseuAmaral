import { FaqSection } from "./styles";
import { TextLink } from "../ui";
import { WHATSAPP_URL } from "@/app/lib/contact";

const questions = [
  {
    question: "Colocar implante dói?",
    answer:
      "O procedimento é feito com anestesia local, para que você não sinta dor durante a cirurgia. Nos dias seguintes é comum haver inchaço e algum desconforto, que costumam ser controlados com a medicação e os cuidados orientados na consulta.",
  },
  {
    question: "Quanto tempo leva um tratamento com implante?",
    answer:
      "Depende de cada caso. Em geral, o implante precisa de alguns meses para se integrar ao osso antes da coroa definitiva. Na avaliação, você fica sabendo as etapas e o prazo previsto para o seu caso.",
  },
  {
    question: "Quem pode colocar implante?",
    answer:
      "Muitos adultos que perderam um ou mais dentes podem. A avaliação considera a saúde da gengiva, a quantidade de osso e condições como diabetes sem controle e tabagismo. Conte na consulta quais remédios você usa.",
  },
  {
    question: "Tenho medo de dentista. E agora?",
    answer:
      "Isso é mais comum do que parece. Avise já na mensagem: a primeira consulta pode ser só uma conversa, e você pode pedir uma pausa a qualquer momento.",
  },
  {
    question: "Quais são os horários de atendimento?",
    answer:
      "De segunda a sexta, das 14h às 21h, e no sábado, o dia todo. Os horários podem variar, então confirme o seu pelo WhatsApp antes de vir.",
  },
];

export function Faq() {
  return (
    <FaqSection id="duvidas" $tone="paper">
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
