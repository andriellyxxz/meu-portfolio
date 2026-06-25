// App.tsx
import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Education } from "./components/Education";
import { Portfolio } from "./components/Portfolio";

export default function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  if (showPortfolio) {
    return <Portfolio onBack={() => setShowPortfolio(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onOpenPortfolio={() => setShowPortfolio(true)} />
      <main>
        <Hero onOpenPortfolio={() => setShowPortfolio(true)} />
        <About />
        <Education />
      </main>
      
      <footer className="text-center py-6 px-4 text-sm text-gray-500 border-t border-gray-200">
        <p>© 2026 Andrielly Tavares da Costa</p>
      </footer>
    </div>
  );
}