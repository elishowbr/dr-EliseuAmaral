import { defaultTheme } from "@/app/styles/theme/default";
import { keyframes, styled } from "styled-components";
import { Section } from "../ui";

const { color, ease, radius, space } = defaultTheme;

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
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 3.5rem 3rem;
    margin-top: 2.25rem;
  }

  li a {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    height: 100%;
  }

  .corner {
    position: absolute;
    top: 0;
    right: 0;
    width: 88px;
    height: 88px;
    pointer-events: none;

    rect {
      transform: scale(0);
      transform-box: fill-box;
      transform-origin: center;
    }
  }

  .icon {
    position: relative;
    overflow: hidden;
    width: 110px;
    height: 110px;
    border-radius: ${radius};
    background-color: ${color.cobalt};

    .drawing {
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
    .icon {
      transition: transform 0.15s;
    }

    a:active .icon {
      transform: scale(0.96);
    }

    a:hover .drawing, a:focus-visible .drawing {
      animation: ${hop} 0.45s ease-out;
    }
  }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .corner rect {
      transition: transform 0.22s ease-in;
    }

    a:not(:hover, :focus-visible) .corner rect {
      /* O atraso de cada pastilha vale só na chegada. Na saída, todas somem juntas. */
      transition-delay: 0s !important;
    }

    a:hover .corner rect, a:focus-visible .corner rect {
      transform: none;
      transition: transform 0.38s ${ease.spring};
    }
  }
`;
