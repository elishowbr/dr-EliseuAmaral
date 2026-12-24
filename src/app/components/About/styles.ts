import { defaultTheme } from "@/app/styles/theme/default";
import styled from "styled-components";

export const AboutMe = styled.section`
  display: grid;
  gap: 2rem;
  padding: 3.5rem 5vw 4rem;

  .aboutPhoto img {
    display: block;
    width: 100%;
    height: 14rem;
    border-radius: 8px;
    object-fit: cover;
  }

  h2 {
    margin-bottom: 1rem;
  }

  .aboutLead {
    max-width: 48ch;
    font-size: 1.125rem;
    line-height: 1.6;
  }

  dl {
    display: grid;
    gap: 1rem;
    margin-block: 1.75rem;

    div {
      display: grid;
      grid-template-columns: 4.5rem 1fr;
      gap: 1rem;
      align-items: baseline;
    }

    dt {
      color: ${defaultTheme.blue_400};
      font-family: var(--font-lora);
      font-size: 1.6rem;
      line-height: 1.2;
    }

    dd {
      max-width: 52ch;
      line-height: 1.6;
    }
  }

  details {
    h3 {
      margin-block: 1.25rem 0.4rem;
      color: ${defaultTheme.blue_600};
      font-size: 1.1rem;
      font-weight: 600;
    }

    p {
      max-width: 65ch;
      margin-bottom: 0.75rem;
      line-height: 1.6;
    }
  }

  summary {
    width: fit-content;
    color: ${defaultTheme.blue};
    font-weight: 500;
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }

  @media (min-width: 768px) {
    .aboutPhoto img {
      height: 20rem;
    }
  }

  @media (min-width: 1024px) {
    grid-template-columns: 2fr 3fr;
    gap: 4rem;
    align-items: start;
    padding-block: 5rem;

    .aboutPhoto img {
      height: 28rem;
    }
  }

  @media (min-width: 1440px) {
    padding-inline: 15vw;
  }
`;
