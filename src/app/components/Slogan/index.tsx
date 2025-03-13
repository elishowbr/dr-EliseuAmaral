import { WhatsappButton } from "../Header/styles";
import { SloganSection } from "./styles";

export function Slogan() {
    return (
        <SloganSection id="slogan">

            <div className="objectiveInfo" tabIndex={0}>
                <h2>Meu Objetivo</h2>
                <p>Minha atuação vai além da reabilitação oral - envolve o acompanhamento completo das condições de saúde, sempre em busca de resultados que efetivamente <strong>melhorem a qualidade de vida</strong> de cada pessoa que confia em meus cuidados.</p>
            </div>

                <div tabIndex={0} className="gridContainer">
                    <div className="sloganContainer">
                        <div className="authorText">
                            <h4>"Entre a Arte e a Ciência vivem os bons dentistas"</h4>
                            <h3>Eliseu Amaral</h3>
                        </div>
                        <WhatsappButton
                        id="wppContact"
                        target="_blank"
                        $text={'Agende sua Consulta'}
                        href="https://wa.me/85988994048?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação!"
                        aria-label="ContatoWhatsapp"
                    />
                    </div>
                </div>

        </SloganSection>
    )
}