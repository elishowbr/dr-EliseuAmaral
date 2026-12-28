import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Split, enter } from "../ui";

const { color, ease, grout, radius, space } = defaultTheme;

export const FaqSection = styled(Split)`
  .faqIntro h2 {
    margin-bottom: ${space.sm};
  }

  .faqIntro p {
    color: ${color.text};
  }

  .faqList {
    display: grid;
    gap: ${grout};
    align-content: start;
  }

  details {
    border-radius: ${radius};
    background-color: ${color.ice};

    p {
      max-width: 65ch;
      padding: 0 ${space.md} ${space.md};
      color: ${color.text};
    }
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${space.sm};
    padding: 1.1rem ${space.md};
    font-weight: 700;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "";
      flex: none;
      width: 0.65rem;
      height: 0.65rem;
      border-right: 3px solid ${color.cobalt};
      border-bottom: 3px solid ${color.cobalt};
      transform: translateY(-25%) rotate(45deg);
      transition: transform 0.2s;
    }

    &:hover {
      color: ${color.cobalt};
    }
  }

  details[open] summary::after {
    transform: translateY(25%) rotate(-135deg);
  }

  @media (prefers-reduced-motion: no-preference) {
    details[open] > p {
      animation: ${enter} 0.4s ${ease.soft};
    }
  }
`;
