const express = require('express')
const http = require('http')
const socketIo = require('socket.io')
const cors = require('cors')
const { Chess } = require('chess.js')

const app = express()
app.use(cors())
const server = http.createServer(app)
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

const rooms = new Map()

class GameRoom {
  constructor(id, player1) {
    this.id = id
    this.players = [player1]
    this.game = new Chess()
    this.messages = []
  }

  addPlayer(player) {
    if (this.players.length < 2) {
      this.players.push(player)
      return true
    }
    return false
  }
}

io.on('connection', (socket) => {
  socket.on('createRoom', (nickname, callback) => {
    const roomId = Math.random().toString(36).substr(2, 9)
    const player = { id: socket.id, nickname }
    rooms.set(roomId, new GameRoom(roomId, player))
    socket.join(roomId)
    callback({ roomId })
  })

  socket.on('joinRoom', (roomId, nickname, callback) => {
    const room = rooms.get(roomId)
    if (room) {
      const player = { id: socket.id, nickname }
      if (room.addPlayer(player)) {
        socket.join(roomId)
        io.to(roomId).emit('gameState', room.game)
        callback({ success: true })
      } else {
        callback({ success: false, message: 'Комната заполнена' })
      }
    } else {
      callback({ success: false, message: 'Комната не найдена' })
    }
  })

  socket.on('makeMove', (move) => {
    const room = findRoomBySocket(socket)
    if (room && room.game.turn() === getColor(socket, room)) {
      try {
        room.game.move(move)
        io.to(room.id).emit('gameState', room.game)
      } catch (e) {
        socket.emit('illegalMove', e.message)
      }
    }
  })

  socket.on('sendMessage', (text) => {
    const room = findRoomBySocket(socket)
    if (room) {
      const message = { text, sender: socket.id }
      room.messages.push(message)
      io.to(room.id).emit('message', message)
    }
  })
})

function findRoomBySocket(socket) {
  for (let room of rooms.values()) {
    if (room.players.some(p => p.id === socket.id)) return room
  }
}

function getColor(socket, room) {
  return room.players[0].id === socket.id ? 'w' : 'b'
}

server.listen(5000, () => {
  console.log('Server running on port 5000')
})