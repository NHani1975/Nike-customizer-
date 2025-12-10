import { useState } from "react";

export default function QuantityAddChart() {
  const [quantity, setQuantity] = useState(3);

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => {
    if (quantity > 1) setQuantity((q) => q - 1);
  };

  return (
    <div className="flex flex-col items-center gap-5 mt-6">
      {/* Quantity */}
      <div className="w-[100px] flex items-center justify-between text-white">
        <button
          onClick={decrease}
          className="w-7 h-7 rounded-md border border-white flex items-center justify-center hover:bg-white hover:text-black transition"
        >
          –
        </button>

        <span className="text-2xl">{quantity}</span>

        <button
          onClick={increase}
          className="w-7 h-7 rounded-md border border-white flex items-center justify-center hover:bg-white hover:text-black transition"
        >
          +
        </button>
      </div>

      <button className="w-52 bg-white text-black py-3 rounded-full font-semibold shadow-md hover:bg-gray-200 transition">
        Add to cart
      </button>
    </div>
  );
}
