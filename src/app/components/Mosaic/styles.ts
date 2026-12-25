import { defaultTheme } from "@/app/styles/theme/default";
import { keyframes, styled } from "styled-components";

const { radius } = defaultTheme;

const place = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const MosaicFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 14 / 13;

  .photo {
    position: absolute;
    /* Termina atrás das pastilhas, para não aparecer na borda de baixo */
    inset: 0 0 4%;
    overflow: hidden;
    border-radius: ${radius.large} ${radius.large} 0 0;

    img {
      width: 100%;
      height: 100%;
      object-position: 50% 4%;
    }
  }

  .tiles {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  @media (prefers-reduced-motion: no-preference) {
    .smile {
      animation: ${place} 0.35s ease-out backwards;
    }
  }
`;
