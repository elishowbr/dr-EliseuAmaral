import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { Section } from "../ui";

const { color, grout, media, radius, space } = defaultTheme;

export const ContactSection = styled(Section)`
  display: grid;
  gap: ${grout};

  .talk {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${space.md};
    padding: clamp(1.75rem, 4vw, 3rem);
    border-radius: ${radius};
    background-color: ${color.cobalt};
    color: ${color.white};

    p {
      max-width: 40ch;
      color: ${color.onDark};
    }

    a:last-child {
      margin-top: auto;
    }

    :focus-visible {
      outline-color: ${color.white};
    }
  }

  address {
    display: flex;
    flex-direction: column;
    font-size: 1.25rem;
    font-style: normal;
    font-weight: 500;

    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 4px;
      }
    }
  }

  .place {
    display: flex;
    flex-direction: column;
    padding: ${grout};
    border-radius: ${radius};
    background-color: ${color.ice};
  }

  iframe {
    flex: 1 0 auto;
    width: 100%;
    height: 18rem;
    border: 0;
    border-radius: 3px;
    background-color: ${color.sky};
  }

  .placeText {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: ${space.xs} 2rem;
    padding: ${space.md} 1.25rem ${space.sm};
    font-size: 1.1875rem;

    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      color: ${color.cobalt};
    }
  }

  ${media.tablet} {
    grid-template-columns: 1fr 1fr;
  }
`;
