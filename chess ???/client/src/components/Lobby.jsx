import { useState } from 'react'
import io from 'socket.io-client'

const Lobby = ({ setRoom, setPlayer }) => {
  const [nickname, setNickname] = useState('')
  const [roomId, setRoomId] = useState('')

  const socket = io()

  const createRoom = () => {
    socket.emit('createRoom', nickname, (response) => {
      setRoom(response.roomId)
      setPlayer({ id: socket.id, nickname, color: 'white' })
    })
  }

  const joinRoom = () => {
    socket.emit('joinRoom', roomId, nickname, (response) => {
      if (response.success) {
        setRoom(roomId)
        setPlayer({ id: socket.id, nickname, color: 'black' })
      } else {
        alert(response.message)
      }
    })
  }

  return (
    <div>
      <input
        placeholder="Никнейм"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />
      <button onClick={createRoom}>Создать комнату</button>
      <div>
        <input
          placeholder="ID комнаты"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />
        <button onClick={joinRoom}>Присоединиться</button>
      </div>
    </div>
  )
}

export default Lobby