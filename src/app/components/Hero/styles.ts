import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color, font, media, space } = defaultTheme;

export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  display: grid;
  gap: ${space.lg};
  padding: ${space.xl} ${space.gutter} 0;
  background-color: ${color.cobalt};
  color: ${color.white};

  .heroText {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: ${space.md};
  }

  h1 {
    max-width: 12ch;
    font-size: ${font.display};
    letter-spacing: -0.03em;
    line-height: 1.03;
  }

  .heroHours {
    color: ${color.onDark};
    font-size: ${font.small};
  }

  .heroPhoto {
    width: 100%;
    max-width: 36rem;
    justify-self: center;
  }

  ${media.desktop} {
    grid-template-columns: 1fr minmax(0, 38rem);
    align-items: end;
    gap: ${space.xl};

    .heroText {
      align-self: center;
      padding-bottom: ${space.xl};
    }

    .heroPhoto {
      max-width: none;
    }
  }
`;
