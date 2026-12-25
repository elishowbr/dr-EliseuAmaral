"use client";

import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/Global";
import { defaultTheme } from "./styles/theme/default";
import { Header } from "./components/Header";
import { HeroSection } from "./components/Hero";
import { Specialties } from "./components/Specialties";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Rodape } from "./components/Footer";
import { FirstVisit } from "./components/FirstVisit";
import { Faq } from "./components/Faq";
import { WhatsappButton } from "./components/WhatsappButton";
import { Fear } from "./components/Fear";

export default function Home() {
  return (
    <>
      <ThemeProvider theme={defaultTheme}>
        <GlobalStyle />
        <Header /> 
        <HeroSection/>
        <About/>
        <FirstVisit/>
        <Fear/>
        <Specialties/>
        <Faq/>
        <Contact/>
        <Rodape />
        <WhatsappButton/>
      </ThemeProvider>
    </>
  );
}
