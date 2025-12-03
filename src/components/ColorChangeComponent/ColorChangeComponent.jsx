// 1.Создайте новый компонент "ColorChangeComponent.jsx".
// 2.Используйте хуки useState и useEffect.
// 3.В зависимости от длины введенного текста изменяйте цвет фона текстового поля.
// 4.Запустите приложение, проверьте его работу.
import { useEffect, useState } from "react";


//1 step montage
function ColorChangeComponent() {
  const [text, setText] = useState("");
  const [backgroundColor, setBackgroundColor] = useState("red");
  useEffect(() => {
    if (text.length < 5) {
      setBackgroundColor("red"); //можно без => ф-ии,eсли пред-щее сост-е не испол-ся.
    } else if (text.length <= 10) {
      setBackgroundColor("yellow");
    } else {
      setBackgroundColor("green");
    }
  }, [text]);
  // 5 step change [text] in useEffect

  // 2 step structure
  return (
    <div className="color-change">
      <input
        type="text"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          // console.log(event)
        }}
      />

      <input type="text" style={{ backgroundColor }} />
      {/* 3 step onChange
            4 step value={text}
            */}

      <input
        type="text"
        value={text}
        style={{ backgroundColor }}
        onChange={(event) => {
          setText(event.target.value);
        }}
      />
    </div>
  );
}
export default ColorChangeComponent;
