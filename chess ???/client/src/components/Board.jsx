const Board = ({ board, makeMove }) => {
  const renderSquare = (piece, index) => {
    const x = index % 8
    const y = Math.floor(index / 8)
    return (
      <div
        key={index}
        className={`square ${(x + y) % 2 === 0 ? 'light' : 'dark'}`}
        onClick={() => handleSquareClick(x, y)}
      >
        {piece}
      </div>
    )
  }

  return <div className="chess-board">{board.flat().map(renderSquare)}</div>
}

export default Board