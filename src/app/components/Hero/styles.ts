import { defaultTheme } from "@/app/styles/theme/default";
import { keyframes, styled } from "styled-components";

const reveal = keyframes`
  from { clip-path: ellipse(100% 0% at 50% 0%); }
  to { clip-path: ellipse(100% 100% at 50% 0%); }
`;

export const Hero = styled.section`
  display: flex;
  flex-direction: column;
  background-color: ${defaultTheme.blue_600};
  color: ${defaultTheme.white};

  .heroText {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
    padding: 2.5rem 5vw;
  }

  h1 {
    max-width: 16ch;
    font-family: var(--font-lora);
    font-size: clamp(2.25rem, 9vw, 2.75rem);
    font-weight: 400;
    line-height: 1.15;
    text-wrap: balance;
  }

  .heroLead {
    max-width: 44ch;
    font-size: 1.125rem;
    line-height: 1.6;
  }

  .heroHours {
    color: ${defaultTheme.softblue};
    line-height: 1.5;
  }

  .heroButtons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    width: 100%;

    a {
      flex: 1 1 14rem;
      padding: 0.9rem 1.5rem;
      border-radius: 8px;
      font-size: 1.05rem;
      font-weight: 500;
      text-align: center;
      transition: background-color 0.2s, color 0.2s;
    }

    .primary {
      background-color: ${defaultTheme.white};
      color: ${defaultTheme.blue_600};

      &:hover {
        background-color: ${defaultTheme.softblue};
      }
    }

    .secondary {
      border: 1px solid ${defaultTheme.softblue};
      color: ${defaultTheme.white};

      &:hover {
        background-color: ${defaultTheme.drkblue};
      }
    }
  }

  /* A borda de baixo da foto repete a curva do sorriso do logo */
  .heroPhoto {
    height: 22rem;
    background: linear-gradient(${defaultTheme.blue_600} 60%, ${defaultTheme.white_200} 60%);

    .photoFrame {
      position: relative;
      height: 100%;
      overflow: hidden;
      clip-path: ellipse(100% 100% at 50% 0%);
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 50% 12%;
    }
  }

  @media (min-width: 768px) {
    .heroText {
      padding-block: 4rem;
    }

    .heroButtons a {
      flex: 0 1 auto;
    }

    .heroPhoto {
      height: 30rem;
    }
  }

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: stretch;
    justify-content: space-between;
    gap: 4rem;
    min-height: min(80vh, 44rem);
    padding-inline: 5vw;

    .heroText {
      flex: 1 1 55%;
      justify-content: center;
      gap: 1.5rem;
      padding-inline: 0;
    }

    h1 {
      font-size: clamp(3rem, 4.6vw, 4.25rem);
    }

    .heroPhoto {
      flex: 0 1 26rem;
      height: auto;
      padding-bottom: 3rem;
      background: none;

      /* Aproxima o enquadramento do dentista */
      img {
        position: absolute;
        top: 0;
        left: -14%;
        width: 128%;
        height: 128%;
      }
    }
  }

  @media (min-width: 1440px) {
    padding-inline: 15vw;

    .heroPhoto {
      flex-basis: 30rem;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .photoFrame {
      animation: ${reveal} 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
  }
`;
