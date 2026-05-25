import { useState, useEffect } from 'react'
import './App.css'

/*Aqui jogadores são tipados */
type Players = 'O' | 'X';

/* Função principal do jogo */
function App() {

/* Const para armazenar o turno, o vencedor, se houve empate e as posições marcadas */
  const [turn, setTurn] = useState<Players>('O');
  const [winner, setWinner] = useState<Players | null>(null);
  const [draw, setDraw] = useState<boolean | null>(null);


  /* Vamos armazenar as posições como um objeto
  { 0: 'X',
    1: 'O',
    2: 'X',
  }
  */

  const [marks, setMarks] = useState<{[key: string]: Players}>({})
  const gameOver = !!winner || !!draw;
  /* Função para criar as 9 células do tabuleiro */
  const getSquares = () => {
    return new Array(9).fill(true);
  };
/* Função para jogar, recebe o índice da célula clicada */
  const play = (index: number) => {

    if (marks[index] || gameOver) {
      return;
    }

    setMarks(prev => ({...prev, [index]: turn }));
    setTurn(prev => prev === 'X' ? 'O' : 'X');
  };
/* Função para verificar qual marca está na célula, se houver */
  const getCellPlayed = (index: number) => {
    if (!marks[index]) {
      return;
    }
    return marks[index];
  };

  /* Função para verificar se há um vencedor de acordo com as combinações possíveis */
  const checkWinner = () => {
    const victoryConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],

      [0, 4, 8],
      [2, 4, 6],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
    ];
    /* Verifica cada combinação de vitória para ver se as marcas são iguais e não vazias */
    for (const line of victoryConditions) {
      const [a, b, c] = line;
      if (marks[a] && marks[a] === marks[b] && marks[a] === marks[c]) {
        return marks[a];
      }
    }
  };
  /* Função para resetar o jogo, limpando as marcas, resetando o turno e os estados de vencedor e empate */
  const reset = () => {
    setMarks({});
    setTurn('O');
    setWinner(null);
    setDraw(null);
  };
  /* useEffect para verificar o vencedor ou empate sempre que as marcas forem atualizadas */
  useEffect(() => {
    const winner = checkWinner();

    if (winner) {
      setWinner(winner);
    } else 
      if (Object.keys(marks).length === 9) {
      setDraw(true);
    }
  }, [marks]);
  /* Renderização do componente, mostrando o título, o vencedor ou empate, o botão de reset e o tabuleiro com as células que pode clicar */
  return (
    <div className='container'>
      <h1>Jogo da Velha</h1>

      {winner && <h2>'{winner}' ganhou!</h2>}
      
      {draw && <h2>Empate!</h2>}

      {gameOver && (<button onClick={reset}>Jogar Novamente</button>)}

      {!gameOver && <p> É a vez de {turn}</p>}
      /* Tabuleiro do jogo, cada célula é um div que pode ser clicada para jogar, mostrando a marca correspondente */
      <div className={`board ${gameOver ? 'game-over' : null}`}>
      {getSquares().map((_, i) => (
        <div className={`cell ${getCellPlayed(i)}`} onClick={() => play(i)}>
          {marks[i]}
        </div>
      ))}
      </div>
    </div>
  )
}

export default App
