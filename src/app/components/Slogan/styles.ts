import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from 'styled-components';

export const SloganSection = styled.section`
    display: flex;
    height: fit-content;
    padding: 3rem 14rem;
    justify-content: space-between;
    background: ${defaultTheme.blue_600};

    & h2, p, h4 {
        color: ${defaultTheme.white};
        text-align: justify;
        line-height: 1.6;
    }

    .objectiveInfo {
        display: grid;
        grid-template-rows: 20% 70%;
        grid-row-gap: 2rem;
        width: 24rem;
    }

    .gridContainer {
            display: grid;
            grid-template-rows: 20% 70%;
            grid-row-gap: 2rem;
            width: 30rem;

            .sloganContainer {
                display: flex;
                flex-flow: column;
                align-items: end;
                justify-content: space-between;
                grid-row-start: 2;

            .authorText {
                & h4 {
                    font-size: 1.1rem;
                    font-style: italic;
                    letter-spacing: 1px;
                    font-weight: 300;
                    text-shadow: 4px 4px 6px #000000;
                    text-align: end;
                }

                & h3 {
                    color: ${defaultTheme.white};
                    font-weight: 400;
                    text-align: end;
                }
            }
        }
    }


    #wppContact {
            align-self: last baseline;
            background-color: ${defaultTheme.white};
            color: ${defaultTheme.blue_600};

            &:hover {
                background: ${defaultTheme.blue_400};
                color: ${defaultTheme.white};
            }
        }

    @media (min-width: 375px) or (max-width: 375px) {
        flex-direction: column;
        padding: 4rem 1rem;

        .objectiveInfo {
            max-width: 100%;
        }

    .gridContainer {
        width: 100%;

        .sloganContainer {
            height: 10rem;
        }
    }
    }

    @media (min-width: 768px) {
        padding-inline: 4rem;
    }

    @media (min-width: 1440px) {
        flex-direction: row;
        padding-inline: 14rem;

        .objectiveInfo {
            width: 32rem;
        }
    }
`