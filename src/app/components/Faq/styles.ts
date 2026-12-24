import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const FaqSection = styled.section`
  display: grid;
  gap: 2rem;
  padding: 3.5rem 5vw 0;

  .faqIntro {
    h2 {
      margin-bottom: 0.75rem;
    }

    a {
      color: ${defaultTheme.blue};
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  details {
    border-bottom: 1px solid ${defaultTheme.softblue};

    p {
      max-width: 65ch;
      padding-bottom: 1.25rem;
      line-height: 1.6;
    }
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 1.1rem;
    color: ${defaultTheme.blue_600};
    font-size: 1.05rem;
    font-weight: 500;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "";
      flex: none;
      width: 0.6rem;
      height: 0.6rem;
      margin-right: 0.25rem;
      border-right: 2px solid ${defaultTheme.blue_400};
      border-bottom: 2px solid ${defaultTheme.blue_400};
      transform: rotate(45deg);
      transition: transform 0.2s;
    }

    &:hover {
      color: ${defaultTheme.blue_400};
    }
  }

  details[open] summary::after {
    transform: rotate(-135deg);
  }

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 2fr;
    gap: 4rem;
    padding-top: 5rem;
  }

  @media (min-width: 1440px) {
    padding-inline: 15vw;
  }
`;
