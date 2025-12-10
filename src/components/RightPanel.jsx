import QuantityAddChart from "./QuantityAddChart";
export default function RightPanel(props) {
  const colors = [
    { id: "red", className: "bg-red-500" },
    { id: "black", className: "bg-black" },
    { id: "green", className: "bg-green-500" },
    { id: "blue", className: "bg-blue-700" },
  ];
  function handleColorSelect(colorId) {
    props.onColorChange(colorId);
  }
  function getColorClasses(colorId, baseClass) {
    return `
      ${baseClass}
      ${
        props.selectedColor === colorId
          ? "ring-2 ring-white scale-110"
          : "opacity-80 hover:opacity-100"
      }
    `;
  }
  return (
    <div className="h-[550px] mt-12 px-12 flex flex-col justify-between gap-6">
      <div className="flex gap-2">
        {colors.map((color) => (
          <button
            key={color.id}
            type="button"
            onClick={() => handleColorSelect(color.id)}
            className={getColorClasses(
              color.id,
              `w-10 h-10 rounded-full cursor-pointer ${color.className} transition`
            )}
          />
        ))}
      </div>
      <QuantityAddChart />
    </div>
  );
}
