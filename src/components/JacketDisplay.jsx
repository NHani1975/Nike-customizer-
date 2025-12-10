import { AnimatePresence, motion } from "framer-motion";

export default function JacketDisplay({ selectedColor }) {
  // Map color -> image path
  const jacketImages = {
    red: "/public/images/Red Jacket.png",
    black: "/public/images/puffer-open-cover.png",
    green: "/public/images/Green.png",
    blue: "/public/images/blue.png",
  };

  const jacketSrc = jacketImages[selectedColor] || jacketImages.red;

  return (
    <div className="absolute top-16 left-1/2 -translate-x-1/2 flex items-center justify-center">
      <div className="w-[650px] h-[650px] rounded-full bg-white/25 shadow-[0_0_200px_100px_rgba(255,255,255,0.3)] flex items-start justify-center overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedColor}
            src={jacketSrc}
            alt={`${selectedColor} jacket`}
            className="w-[550px] select-none block mx-auto mt-4"
            initial={{ x: 200, opacity: 0 }} // new jacket enters from the right
            animate={{ x: 0, opacity: 1 }} // moves to center
            exit={{ x: -200, opacity: 0 }} // old jacket leaves to the left
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
