import { WhatsappButton } from "../Header/styles";
import { SloganSection } from "./styles";
import { Oooh_Baby } from "next/font/google";


const babyFont = Oooh_Baby({
    subsets: ["latin"],
    weight: ["400"]
});

export function Slogan() {
    const frase = `"Entre a Arte e a Ciência estagiam os bons dentistas"`
    return (
        <SloganSection id="slogan">

            <div className="objectiveInfo" tabIndex={0}>
                <h2>Meu Objetivo</h2>
                <p>Minha atuação vai além da reabilitação oral - envolve o acompanhamento completo das condições de saúde, sempre em busca de resultados que efetivamente <strong>melhorem a qualidade de vida</strong> de cada pessoa que confia em meus cuidados.</p>
            </div>

                <div tabIndex={0} className="gridContainer">
                    <div className="sloganContainer">
                        <div className="authorText">
                            <h3 className={babyFont.className}>{frase}</h3>
                            <h4>Eliseu Amaral</h4>
                        </div>
                        <WhatsappButton
                        id="whatsappButton"
                        target="_blank"
                        $text={'Agende sua Consulta'}
                        href="https://wa.me/85988989216?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação!"
                        aria-label="ContatoWhatsapp"
                    />
                    </div>
                </div>

        </SloganSection>
    )
}