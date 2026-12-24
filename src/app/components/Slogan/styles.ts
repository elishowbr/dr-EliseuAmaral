import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from 'styled-components';

export const SloganSection = styled.section`
    display: flex;
    justify-content: space-between;
    background: ${defaultTheme.blue_600};

    & h2, p, h3 {
        color: ${defaultTheme.white_200};
        text-align: justify;
        line-height: 1.6;
    }

    .objectiveInfo {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    .gridContainer {
            display: grid;
            grid-template-rows: 20% 70%;
            grid-row-gap: 2rem;

            .sloganContainer {
                display: flex;
                flex-flow: column;
                align-items: end;
                grid-row-start: 2;
                gap: 2rem;

            .authorText {
                & h3 {
                    font-size: 1.8rem;
                    font-style: italic;
                    letter-spacing: 1px;
                    font-weight: 400;
                    text-align: end;
                }

                & h4 {
                    color: ${defaultTheme.white};
                    font-weight: 400;
                    text-align: end;
                }
            }
        }
    }

    #wppContact {
            padding: 0.75rem 1.4rem;
            border-radius: 8px;
            font-weight: 600;
            background-color: ${defaultTheme.white};
            color: ${defaultTheme.blue_600};

            &:hover {
                background: ${defaultTheme.blue_400};
                color: ${defaultTheme.white};
            }
        }

@media (min-width: 375px) or (max-width: 375px) {
    flex-direction: column;
    align-items: center;
    padding-block: 6rem;

    .objectiveInfo {
        max-width: 90vw;
    }

    .gridContainer {
        width: 90vw;
    }
}

    @media (min-width: 768px) {
        padding-inline: 5vw;
    }

    @media (min-width: 1440px) {
        flex-direction: row;
        align-items: stretch;
        padding-inline: 15vw;
        
        .objectiveInfo {
            width: 42rem;
        }
    }
`;