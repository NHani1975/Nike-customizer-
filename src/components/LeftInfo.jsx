import { AnimatePresence, motion } from "framer-motion";

export default function LeftInfo(props) {
  const texts = [
    { id: "red", line1: "Wear Your Style", line2: "With Comfort" },
    { id: "blue", line1: "Elevate Your Look", line2: "With Every Layer" },
    { id: "black", line1: "Define Your Fashion", line2: "With Confidence" },
    { id: "green", line1: "Step Into Style", line2: "With Pure Comfort" },
  ];

  const currentText = texts.find((t) => t.id === props.selectedColor);

  return (
    <div
      className="
        mt-10 px-6 flex flex-col gap-6 
        md:h-[550px] md:mt-12 md:px-12 md:justify-between
      "
    >
      {/* Animated Heading */}
      <AnimatePresence mode="wait">
        <motion.h1
          key={props.selectedColor}
          className="
            text-white font-bold 
            text-3xl leading-snug 
            sm:text-4xl 
            md:text-5xl md:leading-tight
          "
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {currentText.line1} <br />
          {currentText.line2}
        </motion.h1>
      </AnimatePresence>

      {/* Info block — hidden on mobile AND tablet */}
      <div className="hidden lg:block">
        <h2 className="text-white font-semibold text-2xl sm:text-3xl">
          Premium <br /> Casual
        </h2>

        <div className="flex items-center text-white gap-2 mt-4">
          <p className="text-sm sm:text-base">Quality Factor:</p>

          <div className="flex gap-4 text-lg sm:text-xl">
            <strong>$99.50</strong>
            <strong className="line-through opacity-70">$149.50</strong>
          </div>
        </div>

        <p
          className="
            text-white mt-3 leading-relaxed 
            text-sm sm:text-base 
            max-w-xs md:max-w-sm
          "
        >
          Experience the warmth and softness in every wear! Our cozy sweaters
          are crafted with care, designed for everyday comfort, and tailored to
          keep you stylish and relaxed.
        </p>
      </div>
    </div>
  );
}
