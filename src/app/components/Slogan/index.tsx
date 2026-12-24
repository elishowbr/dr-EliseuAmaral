import { SloganSection } from "./styles";
import { WHATSAPP_URL } from "@/app/lib/contact";
import { Oooh_Baby } from "next/font/google";


const babyFont = Oooh_Baby({
    subsets: ["latin"],
    weight: ["400"]
});

export function Slogan() {
    const frase = `"Entre a Arte e a Ciência estagiam os bons dentistas"`

    return (
        <SloganSection id="slogan">

            <div className="objectiveInfo">
                <h2>Meu Objetivo</h2>
                <p>Minha atuação vai além da reabilitação oral - envolve o acompanhamento completo das condições de saúde, sempre em busca de resultados que efetivamente <strong>melhorem a qualidade de vida</strong> de cada pessoa que confia em meus cuidados.</p>
            </div>

            <div className="gridContainer">
                    <div className="sloganContainer">
                        <div className="authorText">
                            <h3 className={babyFont.className}>{frase}</h3>
                            <h4>Eliseu Amaral</h4>
                        </div>
                        <a id="wppContact" href={WHATSAPP_URL} target="_blank">Agendar pelo WhatsApp</a>
                    </div>
            </div>

        </SloganSection>
    )
}
