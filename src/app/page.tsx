"use client";

import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/Global";
import { defaultTheme } from "./styles/theme/default";
import { Header } from "./components/Header";
import { HeroSection } from "./components/Hero";
import { Especialidades } from "./components/Main";
import { About } from "./components/About";
import { Slogan } from "./components/Slogan";
import { Contact } from "./components/Contact";
import { Rodape } from "./components/Footer";

export default function Home() {
  return (
    <>
      <ThemeProvider theme={defaultTheme}>
        <GlobalStyle />
        <Header /> 
        <HeroSection/>
        <Especialidades/>
        <About/>
        <Slogan/>
        <Contact/>
        <Rodape />
      </ThemeProvider>
    </>
  );
}
