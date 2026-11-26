// import React, { useState } from 'react';


// // 1. Definição de Tipos
// type Player = 'X' | 'O' | null;

// // 2. Função da Lógica de Vitória
// function calculateWinner(squares: Player[]): Player {
//   const lines = [
//     [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
//     [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
//     [0, 4, 8], [2, 4, 6]            // Diagonais
//   ];
//   for (let [a, b, c] of lines) {
//     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
//       return squares[a];
//     }
//   }
//   return null;
// }

// // 3. Objeto de Estilos (StyleSheet em JS)
// const styles: { [key: string]: React.CSSProperties } = {
//   container: {
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: '100vh',
//     backgroundColor: '#f4f6f8',
//     fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//     color: '#333',
//     padding: '20px',
//     boxSizing: 'border-box',
//   },
//   title: {
//     margin: '0 0 8px 0',
//     fontSize: '2rem',
//     color: '#1e293b',
//   },
//   status: {
//     fontSize: '1.25rem',
//     fontWeight: '600',
//     color: '#475569',
//     marginBottom: '16px',
//   },
//   board: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(3, 90px)',
//     gap: '10px',
//     backgroundColor: '#e2e8f0',
//     padding: '10px',
//     borderRadius: '12px',
//     boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
//   },
//   square: {
//     width: '90px',
//     height: '90px',
//     backgroundColor: '#ffffff',
//     border: 'none',
//     borderRadius: '8px',
//     fontSize: '2.25rem',
//     fontWeight: 'bold',
//     cursor: 'pointer',
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     outline: 'none',
//   },
//   buttonReset: {
//     marginTop: '20px',
//     padding: '10px 24px',
//     fontSize: '1rem',
//     fontWeight: '600',
//     color: '#ffffff',
//     backgroundColor: '#2563eb',
//     border: 'none',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
//   },
// };

// // 4. Componente Principal
// export default function App() {
//   const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
//   const [xIsNext, setXIsNext] = useState<boolean>(true);

//   const winner = calculateWinner(board);
//   const isDraw = !winner && board.every((square) => square !== null);

//   function handleClick(index: number) {
//     if (board[index] || winner) return;

//     const nextBoard = board.slice();
//     nextBoard[index] = xIsNext ? 'X' : 'O';
//     setBoard(nextBoard);
//     setXIsNext(!xIsNext);
//   }

//   function handleReset() {
//     setBoard(Array(9).fill(null));
//     setXIsNext(true);
//   }

//   let status: string;
//   if (winner) {
//     status = `Vencedor: ${winner}! 🎉`;
//   } else if (isDraw) {
//     status = 'Empate! 🤝';
//   } else {
//     status = `Próximo a jogar: ${xIsNext ? 'X' : 'O'}`;
//   }

//   return (
//     <div style={styles.container}>
//       {/* Header */}
//       <h1 style={styles.title}>Jogo da Velha</h1>
//       <h2 style={styles.status}>{status}</h2>

//       {/* Board */}
//       <div style={styles.board}>
//         {board.map((value, index) => {
//           // Define a cor de acordo com o jogador ('X' azul, 'O' vermelho)
//           const color = value === 'X' ? '#2563eb' : value === 'O' ? '#dc2626' : '#333';

//           return (
//             <button
//               key={index}
//               onClick={() => handleClick(index)}
//               style={{
//                 ...styles.square,
//                 color: color,
//               }}
//             >
//               {value}
//             </button>
//           );
//         })}
//       </div>

//       {/* Botão Reset */}
//       <button onClick={handleReset} style={styles.buttonReset}>
//         Recomeçar
//       </button>
//     </div>
//   );
// }

import React, { useState } from 'react';
import Login from './login';

type Player = 'X' | 'O' | null;

function calculateWinner(squares: Player[]): Player {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    minHeight: '100vh', backgroundColor: '#f4f6f8', fontFamily: "'Segoe UI', Tahoma, sans-serif",
    color: '#333', padding: '20px', boxSizing: 'border-box',
  },
  title: { margin: '0 0 8px 0', fontSize: '2rem', color: '#1e293b' },
  status: { fontSize: '1.25rem', fontWeight: '600', color: '#475569', marginBottom: '16px' },
  board: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 90px)', gap: '10px',
    backgroundColor: '#e2e8f0', padding: '10px', borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  },
  square: {
    width: '90px', height: '90px', backgroundColor: '#ffffff', border: 'none',
    borderRadius: '8px', fontSize: '2.25rem', fontWeight: 'bold', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  buttonReset: {
    marginTop: '20px', padding: '10px 24px', fontSize: '1rem', fontWeight: '600',
    color: '#ffffff', backgroundColor: '#2563eb', border: 'none', borderRadius: '8px', cursor: 'pointer',
  },
};

export default function App() {
  const [screen, setScreen] = useState<'login' | 'game'>('login');
  const [players, setPlayers] = useState({ p1: 'Jogador 1', p2: 'Jogador 2' });
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  function handleStartGame(player1: string, player2: string) {
    setPlayers({ p1: player1, p2: player2 });
    setScreen('game');
  }

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  function handleClick(index: number) {
    if (board[index] || winner) return;
    const nextBoard = board.slice();
    nextBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(nextBoard);
    setXIsNext(!xIsNext);
  }

  function handleReset() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  if (screen === 'login') {
    return <Login onLogin={handleStartGame} />;
  }

  let status: string;
  if (winner) {
    const winnerName = winner === 'X' ? players.p1 : players.p2;
    status = `Vencedor: ${winnerName} 🎉`;
  } else if (isDraw) {
    status = 'Empate! 🤝';
  } else {
    const nextPlayerName = xIsNext ? players.p1 : players.p2;
    status = `Vez de: ${nextPlayerName} (${xIsNext ? 'X' : 'O'})`;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Jogo da Velha</h1>
      <h2 style={styles.status}>{status}</h2>

      <div style={styles.board}>
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            style={{ ...styles.square, color: value === 'X' ? '#2563eb' : value === 'O' ? '#dc2626' : '#333' }}
          >
            {value}
          </button>
        ))}
      </div>

      <button onClick={handleReset} style={styles.buttonReset}>
        Recomeçar
      </button>
    </div>
  );
}