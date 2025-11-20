import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Concept } from "./components/Concept";
import { Structure } from "./components/Structure";
import { Advantages } from "./components/Advantages";
import { NextSteps } from "./components/NextSteps";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Set favicon
    const link =
      document.querySelector("link[rel~='icon']") as HTMLLinkElement;

    if (link) {
      link.href = "/favicon.svg"; // caminho correto
    } else {
      const newLink = document.createElement("link");
      newLink.rel = "icon";
      newLink.href = "/favicon.svg"; // caminho correto
      document.head.appendChild(newLink);
    }

    // Set page title
    document.title =
      "BiCAR-M | Biofiltro Modular de Carbono Ativado e Biomassa";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <Hero />
      <Concept />
      <Structure />
      <Advantages />
      <NextSteps />
      <Contact />
      <Footer />
    </div>
  );
}
