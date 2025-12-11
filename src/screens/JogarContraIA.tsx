import styled from "@emotion/styled";

interface Props {
  onBack: () => void;
}

const Container = styled.div`
  height: 100vh;
  width: 100%;
  background: #000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
`;

const Button = styled.button`
  margin-top: 20px;
  padding: 12px 24px;
  background: #ffcc00;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  color: #000;
  cursor: pointer;

  &:active {
    transform: scale(0.96);
  }
`;

export default function JogarContraIA({ onBack }: Props) {
  return (
    <Container>
      <h1>OK</h1>
      <Button onClick={onBack}>Voltar</Button>
    </Container>
  );
}
