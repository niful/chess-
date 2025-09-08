import { useEffect, useState } from 'react'
import io from 'socket.io-client'
import Board from './Board'
import Chat from './Chat'
import Timer from './Timer'

const Room = ({ room, player, setRoom }) => {
  const [socket, setSocket] = useState(null)
  const [game, setGame] = useState(null)
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const newSocket = io()
    setSocket(newSocket)

    newSocket.emit('joinRoom', room, player.nickname)

    newSocket.on('gameState', (gameState) => {
      setGame(gameState)
    })

    newSocket.on('message', (message) => {
      setMessages((msgs) => [...msgs, message])
    })

    return () => newSocket.close()
  }, [room])

  const makeMove = (from, to) => {
    socket.emit('makeMove', { from, to })
  }

  const sendMessage = (text) => {
    socket.emit('sendMessage', text)
  }

  return (
    <div>
      <button onClick={() => setRoom(null)}>Выйти</button>
      <div>Комната: {room}</div>
      {game && (
        <>
          <Board board={game.board} makeMove={makeMove} />
          <Timer />
          <Chat messages={messages} sendMessage={sendMessage} />
        </>
      )}
    </div>
  )
}

export default Room