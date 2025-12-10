import LeftInfo from "./LeftInfo";
import RightPanel from "./RightPanel";

export default function HeroContent({ selectedColor, onColorChange }) {
  return (
    <div className="w-full flex justify-between">
      <LeftInfo selectedColor={selectedColor} />
      <RightPanel selectedColor={selectedColor} onColorChange={onColorChange} />
    </div>
  );
}
