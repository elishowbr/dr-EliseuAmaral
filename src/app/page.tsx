"use client";

import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/Global";
import { defaultTheme } from "./styles/theme/default";
import { Header } from "./components/Header";
import { HeroSection } from "./components/Hero";
import { Especialidades } from "./components/Main";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Rodape } from "./components/Footer";
import { Cards } from "./components/Cards";
import { Slogan } from "./components/Slogan";

export default function Home() {
  return (
    <>
      <ThemeProvider theme={defaultTheme}>
        <GlobalStyle />
        <Header /> 
        <HeroSection/>
        <Cards/>
        <Especialidades/>
        <About/>
        <Slogan/>
        <Contact/>
        <Rodape />
      </ThemeProvider>
    </>
  );
}
