import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color, media, space } = defaultTheme;

export const Head = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4.75rem;
  padding: 0.75rem ${space.gutter};
  background-color: ${color.paper};

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    line-height: 1.25;

    strong, small {
      display: block;
    }

    strong {
      font-size: 1.15rem;
      letter-spacing: -0.01em;
    }

    small {
      font-size: 0.85rem;
    }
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
      padding: 0 ${space.gutter} ${space.sm};
      background-color: ${color.paper};
    }

    a {
      padding-block: 0.8rem;
      font-size: 1.15rem;

      &:hover {
        color: ${color.cobalt};
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 6px;
      }
    }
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
      background-color: ${color.ink};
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
      display: inline-block;
    }

    nav, nav.open {
      display: flex;
      flex-direction: row;
      gap: 1.75rem;
      white-space: nowrap;
      position: static;
      padding: 0;

      a {
        font-size: 1.05rem;
      }
    }
  }
`;
