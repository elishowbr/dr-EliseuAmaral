import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

const { color, media, radius } = defaultTheme;

export const FloatingLink = styled.a`
  position: fixed;
  right: 1rem;
  bottom: calc(1rem + env(safe-area-inset-bottom));
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.25rem;
  border-radius: ${radius.small};
  background-color: ${color.whatsapp};
  color: ${color.white};
  font-weight: 700;
  line-height: 1.4;

  ${media.desktop} {
    display: none;
  }
`;
