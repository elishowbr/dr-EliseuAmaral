import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Split } from "../ui";

const { color, grout, space } = defaultTheme;

export const FaqSection = styled(Split)`
  .faqIntro h2 {
    margin-bottom: ${space.sm};
  }

  .faqList {
    display: grid;
    gap: ${grout};
    align-content: start;
  }

  details {
    background-color: ${color.mist};

    &[open] {
      background-color: ${color.ice};
    }

    p {
      max-width: 65ch;
      padding: 0 ${space.md} ${space.md};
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
`;
