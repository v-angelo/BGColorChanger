import React, { useState } from "react";
import Buttons from "./Buttons";

function App() {

  const [color, setColor] = useState("bg-white");

  return (
    <main className={`${color} min-h-screen flex flex-col justify-center items-center`}>
      <Buttons
        color = {color} 
        setColor = {setColor}
      />
    </main>
  )
}

export default App;