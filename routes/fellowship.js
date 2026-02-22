import express from 'express'
import characters from '../data/characters.js'
import * as path from 'path'

const fellowshipRouter = express.Router()
const __dirname = path.resolve()

fellowshipRouter.get('/', (req, res) => {
  const fellowship = characters.filter(
    character => character.category === 'fellowship'
  )
  res.render(path.join(__dirname, '/views/pages/featured'), {
    page: 'characters',
    group: 'fellowship',
    characters: fellowship,
    background: "fellowship",
  })
})

export default fellowshipRouter