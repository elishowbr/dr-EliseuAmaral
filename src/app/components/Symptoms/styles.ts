import { defaultTheme } from "@/app/styles/theme/default";
import { keyframes, styled } from "styled-components";
import { Section } from "../ui";

const { color, grout, radius, space } = defaultTheme;

const hop = keyframes`
  40% { transform: translateY(-4px); }
`;

export const SymptomsSection = styled(Section)`
  h2 {
    margin-bottom: 0.875rem;
  }

  > p {
    color: ${color.text};
  }

  ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: ${grout};
    margin-top: 2.25rem;
  }

  li a {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    height: 100%;
    padding: 1.625rem;
    border-radius: ${radius};
    background-color: ${color.ice};
  }

  .icon {
    overflow: hidden;
    width: 110px;
    height: 110px;
    border-radius: ${radius};
    background-color: ${color.cobalt};

    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
  }

  h3 {
    margin-top: 0.625rem;
    font-size: 1.6875rem;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  li p {
    color: ${color.text};
  }

  strong {
    color: ${color.ink};
  }

  .action {
    margin-top: auto;
    padding-top: ${space.xs};
    font-weight: 700;
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 4px;
  }

  a:hover .action {
    text-decoration-thickness: 3px;
  }

  @media (prefers-reduced-motion: no-preference) {
    a:hover .icon svg, a:focus-visible .icon svg {
      animation: ${hop} 0.45s ease-out;
    }
  }
`;
