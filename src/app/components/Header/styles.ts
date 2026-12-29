import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";
import { enter } from "../ui";

const { color, ease, media, space } = defaultTheme;

export const Head = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: ${space.header};
  /* A abertura começa no alto da página, por trás do cabeçalho */
  margin-bottom: calc(-1 * ${space.header});
  padding: 0.75rem ${space.gutter};
  background-color: ${color.cobalt};
  color: ${color.white};

  /* No alto da página a parede aparece por trás, e o mouse passa para ela entre um link e outro */
  &.atTop {
    background-color: transparent;
    pointer-events: none;

    a, button, nav.open {
      pointer-events: auto;
    }
  }

  /* Aparece devagar, mas fica liso logo, antes de o título chegar perto */
  @media (prefers-reduced-motion: no-preference) {
    transition: background-color 0.15s;

    &.atTop {
      transition-duration: 0.35s;
    }
  }

  :focus-visible {
    outline-color: ${color.white};
  }

  .cta {
    display: none;
  }

  nav {
    display: none;
    font-weight: 500;

    &.open {
      display: flex;
      flex-direction: column;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      padding: ${space.xs} ${space.gutter} ${space.sm};
      background-color: ${color.ink};
    }

    a {
      padding-block: 0.8rem;
      font-size: 1.15rem;

      &:hover {
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 6px;
      }
    }
  }

  @media (prefers-reduced-motion: no-preference) and (max-width: 1023px) {
    nav.open a {
      animation: ${enter} 0.35s ${ease.soft} backwards;
    }

    nav.open a:nth-child(2) { animation-delay: 0.04s; }
    nav.open a:nth-child(3) { animation-delay: 0.08s; }
    nav.open a:nth-child(4) { animation-delay: 0.12s; }
    nav.open a:nth-child(5) { animation-delay: 0.16s; }
  }

  .menuButton {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 44px;
    height: 44px;
    margin-right: -9px;
    border: none;
    background: none;
    cursor: pointer;

    span {
      width: 26px;
      height: 3px;
      background-color: ${color.white};
      transition: transform 0.2s, opacity 0.2s;
    }

    &.open span:nth-child(1) {
      transform: translateY(9px) rotate(45deg);
    }

    &.open span:nth-child(2) {
      opacity: 0;
    }

    &.open span:nth-child(3) {
      transform: translateY(-9px) rotate(-45deg);
    }
  }

  ${media.desktop} {
    .menuButton {
      display: none;
    }

    .cta {
      display: inline-flex;
      min-height: 2.75rem;
      padding-inline: 1.25rem;
      font-size: 1.0625rem;
    }

    nav, nav.open {
      display: flex;
      flex-direction: row;
      gap: 1.75rem;
      white-space: nowrap;
      position: static;
      padding: 0;
      background: none;

      a {
        font-size: 1.0625rem;
      }
    }
  }
`;
