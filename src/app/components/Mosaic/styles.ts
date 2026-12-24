import { keyframes, styled } from "styled-components";

const place = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const MosaicFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 14 / 13;

  /* 7 x 4 vezes o tamanho da moldura, alinhado a ela, para as juntas coincidirem */
  .background {
    position: absolute;
    right: -300%;
    bottom: 0;
    width: 700%;
    height: 400%;
  }

  .photo {
    position: absolute;
    /* Termina atrás das pastilhas, para não aparecer na borda de baixo */
    inset: 0 0 4%;
    overflow: hidden;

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
