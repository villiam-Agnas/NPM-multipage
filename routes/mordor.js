import express from 'express'
import characters from '../data/characters.js'
import * as path from 'path'

const mordorRouter = express.Router()
const __dirname = path.resolve()

mordorRouter.get('/', (req, res) => {
  const mordor = characters.filter(
    character => character.category === 'mordor'
  )
  res.render(path.join(__dirname, '/views/pages/featured'), {
    page: 'characters',
    group: 'Mordor',
    characters: mordor,
    background: "mordor"

  })
})

export default mordorRouter