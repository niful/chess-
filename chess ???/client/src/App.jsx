import { useState } from 'react'
import Lobby from './components/Lobby'
import Room from './components/Room'
import './index.css'

function App() {
  const [room, setRoom] = useState(null)
  const [player, setPlayer] = useState(null)

  return (
    <div className="app">
      {!room ? (
        <Lobby setRoom={setRoom} setPlayer={setPlayer} />
      ) : (
        <Room room={room} player={player} setRoom={setRoom} />
      )}
    </div>
  )
}

export default App