import { useState } from "react";
import Navbar from "./components/NavBar";
import JacketDisplay from "./components/JacketDisplay";
import PriceTag from "./components/PriceTag";
import HeroContent from "./components/HeroContent";

function App() {
  const backgroundColors = {
    red: "bg-red-700",
    black: "bg-gray-700",
    green: "bg-green-700",
    blue: "bg-blue-700",
  };

  const [selectedColor, setSelectedColor] = useState("red");

  return (
    <div
      className={`
    ${backgroundColors[selectedColor]} 
   min-h-screen w-full relative
    overflow-auto       /* mobile + tablet scroll */
    lg:overflow-hidden  /* desktop hide scroll */
  `}
    >
      <Navbar />

      {/* Faded Nike logo */}
      <img
        src="/images/nike.png"
        className="absolute top-32 left-1/2 -translate-x-1/2 w-[800px] opacity-10 select-none pointer-events-none"
        alt="Nike Background"
      />

      <HeroContent
        selectedColor={selectedColor}
        onColorChange={setSelectedColor}
      />

      <JacketDisplay selectedColor={selectedColor} />

      <PriceTag />
    </div>
  );
}

export default App;
