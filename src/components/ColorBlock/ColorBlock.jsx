import { useState, useEffect } from "react";
import "./ColorBlock.css";

const colorsPalette = [
  { id: 1, name: "Світло-червоний", hex: "#fca5a5" },
  { id: 2, name: "Насичений червоний", hex: "#ef4444" },
  { id: 3, name: "Темно-червоний", hex: "#b91c1c" },
  
  { id: 4, name: "Небесно-синій", hex: "#7dd3fc" },
  { id: 5, name: "Яскраво-синій", hex: "#3b82f6" },
  { id: 6, name: "Темно-синій", hex: "#1d4ed8" },
  
  { id: 7, name: "М'ятно-зелений", hex: "#86efac" },
  { id: 8, name: "Трав'яний зелений", hex: "#22c55e" },
  { id: 9, name: "Лісовий зелений", hex: "#15803d" },
  
  { id: 10, name: "Лимонний жовтий", hex: "#fde047" },
  { id: 11, name: "Сонячний жовтий", hex: "#eab308" },
  { id: 12, name: "Гірчичний жовтий", hex: "#b67720ff" }
];

function ColorBlock() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentColor = colorsPalette[currentIndex];

  const nextColor = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % colorsPalette.length);
  };

  useEffect(() => {
    console.log(
      `%c[useEffect] Зміна! Назва: ${currentColor.name} | HEX: ${currentColor.hex}`, 
      `color: ${currentColor.hex}; font-weight: bold; font-size: 14px;`
    );
  }, [currentIndex, currentColor]);

  return (
    <div className="color-block-container">
      <h2>Градієнтна палітра через useEffect</h2>
      
      {/* Передаємо колір безпосередньо в style */}
      <div 
        className="display-block" 
        style={{ backgroundColor: currentColor.hex }}
      >
        <span className="color-text">
          {currentColor.name}
        </span>
      </div>

      <p className="hex-code">Код: {currentColor.hex}</p>

      <button className="toggle-button" onClick={nextColor}>
        Наступний відтінок ➡️
      </button>
    </div>
  );
}

export default ColorBlock;