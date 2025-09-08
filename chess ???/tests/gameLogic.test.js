const { Chess } = require('chess.js')

test('правильный ход пешкой', () => {
  const chess = new Chess()
  chess.move('e4')
  expect(chess.fen()).toContain('e4')
})

test('неправильный ход', () => {
  const chess = new Chess()
  expect(() => chess.move('e5')).toThrow()
})

test('обнаружение шаха', () => {
  const chess = new Chess('rnbqkbnr/pppp1ppp/8/4p3/5P2/5N2/PPPPP1PP/RNBQKB1R b KQkq - 1 2')
  expect(chess.isCheck()).toBe(true)
})