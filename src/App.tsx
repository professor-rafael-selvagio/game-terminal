import { useState } from "react";
import SplashScreen from "./screens/SplashScreen";
import MenuInicial from "./screens/MenuInicial";
import JogarContraIA from "./screens/JogarContraIA";

function App() {
  const [tela, setTela] = useState<"splash" | "menu" | "ia">("splash");

  return (
    <>
      {tela === "splash" && (
        <SplashScreen onFinish={() => setTela("menu")} />
      )}

      {tela === "menu" && (
        <MenuInicial
          onPlayIA={() => setTela("ia")}
          onSearchOpponent={() => alert("Em breve...")}
        />
      )}

      {tela === "ia" && (
        <JogarContraIA onBack={() => setTela("menu")} />
      )}
    </>
  );
}

export default App;
