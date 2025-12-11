import { useEffect, useState } from "react";
import splashImg from "../assets/splash.png";

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Atualiza progressivamente a barra de loading
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + 2; // velocidade do loading (fake)
      });
    }, 100); // 100ms → animação suave

    // Tempo total: 5 segundos para ir ao menu
    const timer = setTimeout(() => {
      onFinish();
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <div style={styles.container}>
      <img src={splashImg} alt="Splash" style={styles.image} />
      <h2 style={styles.text}>Carregando o jogo...</h2>

      {/* Barra de loading */}
      <div style={styles.progressContainer}>
        <div
          style={{
            ...styles.progressBar,
            width: `${progress}%`,
          }}
        />
      </div>

      <p style={styles.progressText}>{progress}%</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#121212",
    color: "white",
    padding: "0 5%",
  },

  image: {
    width: "90vw",
    maxWidth: 380,         // imagem maior
    height: "auto",
    marginBottom: "6vh",
  },

  text: {
    fontSize: "5vw",
    maxHeight: "32px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "3vh",
  },

  progressContainer: {
    width: "80%",
    height: "12px",
    background: "#333",
    borderRadius: "10px",
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    background: "#4caf50",
    transition: "width 0.1s linear",
  },

  progressText: {
    marginTop: "10px",
    fontSize: "14px",
    opacity: 0.8,
  },
};
