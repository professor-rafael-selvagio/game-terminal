import React from "react";
import styled from "@emotion/styled";
import logoImg from "../assets/splash.png"; 

interface MenuInicialProps {
  onPlayIA: () => void;
  onSearchOpponent: () => void;
}

const Container = styled.div`
  height: 100vh;
  width: 100%;
  background: #000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden; /* remove scroll lateral */
  padding: 24px;
  box-sizing: border-box;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
`;

const Logo = styled.img`
  width: 60px;      /* reduzido */
  height: auto;
`;

const GameTitle = styled.h1`
  font-size: clamp(20px, 6vw, 36px);
  margin: 0;
  color: #ffcc00;
  text-transform: uppercase;
  font-weight: 900;
  letter-spacing: 1px;
`;

const Subtitle = styled.p`
  font-size: clamp(14px, 4vw, 18px);
  color: #ccc;
  max-width: 340px;
  text-align: center;
  margin-bottom: 40px;
`;

const Button = styled.button`
  width: 100%;
  max-width: 280px;
  padding: 16px;
  margin: 10px 0;
  background: #ffcc00;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: bold;
  color: #000;
  cursor: pointer;
  transition: 0.2s;

  &:active {
    transform: scale(0.97);
  }
`;

const MenuInicial: React.FC<MenuInicialProps> = ({
  onPlayIA,
  onSearchOpponent
}) => {
  return (
    <Container>
      <TopBar>
        <Logo src={logoImg} alt="Logo" /> 
        <GameTitle>Game Terminal</GameTitle>
      </TopBar>

      <Subtitle>
        Use comandos do terminal para sobreviver nessa jornada.
      </Subtitle>

      <Button onClick={onPlayIA}>Jogar contra IA</Button>
      <Button onClick={onSearchOpponent}>Procurar Oponente</Button>
    </Container>
  );
};

export default MenuInicial;
