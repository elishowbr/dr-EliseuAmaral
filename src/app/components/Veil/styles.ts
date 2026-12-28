import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color } = defaultTheme;

export const VeilSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;

  rect {
    stroke: ${color.cobalt};
    stroke-width: 0.9;
    transform-box: fill-box;
    transform-origin: center;
  }
`;
