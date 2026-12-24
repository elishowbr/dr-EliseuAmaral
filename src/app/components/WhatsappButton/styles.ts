import { defaultTheme } from "@/app/styles/theme/default";
import { styled } from "styled-components";

export const FloatingLink = styled.a`
  position: fixed;
  right: 1rem;
  bottom: calc(1rem + env(safe-area-inset-bottom));
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.25rem;
  border-radius: 999px;
  background-color: #1b7a47;
  box-shadow: 0 4px 12px rgba(9, 47, 100, 0.35);
  color: ${defaultTheme.white};
  font-weight: 600;

  @media (min-width: 1024px) {
    display: none;
  }
`;
