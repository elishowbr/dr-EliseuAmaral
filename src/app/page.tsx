"use client";

import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/Global";
import { defaultTheme } from "./styles/theme/default";
import { Header } from "./components/Header";
import { HeroSection } from "./components/Hero";
import { Symptoms } from "./components/Symptoms";
import { Implant } from "./components/Implant";
import { About } from "./components/About";
import { Quote } from "./components/Quote";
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
        <Symptoms/>
        <Implant/>
        <About/>
        <FirstVisit/>
        <Fear/>
        <Faq/>
        <Quote/>
        <Contact/>
        <Rodape />
        <WhatsappButton/>
      </ThemeProvider>
    </>
  );
}
