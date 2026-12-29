import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color, grout, radius, space } = defaultTheme;

export const GalleryFrame = styled.div`
  display: grid;
  gap: ${space.sm};
  width: 100%;
  max-width: 480px;

  .track {
    display: flex;
    gap: ${grout};
    overflow-x: auto;
    overscroll-behavior-x: contain;
    border-radius: ${radius};
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  figure {
    flex: none;
    width: 100%;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .photos {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${grout};
    aspect-ratio: 4 / 5;
  }

  img {
    flex: 1 1 0;
    width: 100%;
    min-height: 0;
    border-radius: ${radius};
    object-position: 50% 0%;
  }

  figcaption {
    margin-top: 0.75rem;
    color: ${color.text};
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  button {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border: 0;
    border-radius: ${radius};
    background-color: ${color.ice};
    cursor: pointer;

    &:hover {
      background-color: ${color.sky};
    }
  }

  .marks {
    display: flex;
    gap: 4px;

    span {
      width: 16px;
      height: 16px;
      border-radius: 2px;
      background-color: ${color.sky};
    }

    .current {
      background-color: ${color.gum};
    }
  }
`;
