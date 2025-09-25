import Image from "next/image";
import { CardContainer } from "./styles";

export function Cards() {
    return (
        <CardContainer>
            <div  id="cards">
                <div className="card">
                    <Image src="/icons/dentist.svg" alt="Ícone de agendamento" width={75} height={75} />
                    <h3>Agendamento Fácil</h3>
                    <p>Agende suas consultas de forma rápida e prática, com apenas alguns cliques.</p>
                </div>

                <div className="card">
                    <Image src="/icons/safety.svg" alt="Ícone de agendamento" width={75} height={75} />
                    <h3>Equipamentos de ponta</h3>
                    <p>Utilizamos tecnologia avançada para garantir diagnósticos precisos e tratamentos eficazes.</p>
                </div>

                <div className="card">
                    <Image src="/icons/heart.svg" alt="Ícone de agendamento" width={75} height={75} />
                    <h3>Cuidados Personalizados</h3>
                    <p>Cada paciente é único. Oferecemos tratamentos personalizados para atender às suas necessidades específicas.</p>
                </div>
            </div>
        </CardContainer>
    );
}