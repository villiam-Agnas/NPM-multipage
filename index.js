import express from 'express'
import fellowshipRouter from './routes/fellowship.js'
import mordorRouter from './routes/mordor.js'
import * as path from 'path'
import 'dotenv/config'
import characters from './data/characters.js'

const app = express()
const port = process.env.port
const __dirname = path.resolve()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.static('public'))

app.get('/', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/home'), {
    background:'home',

  })
})

app.use('/fellowship', fellowshipRouter)
app.use('/mordor', mordorRouter)

app.get('/:category/:slug', (req, res) => {
  const {category, slug} = req.params;
  const character = characters.find(character => character.category === category && character.slug === slug);
  if(!character) {
    return res.status(404).send('Page not found');
  }
  res.render('pages/featured', {
    page: 'character',
    headTitle: character.title,
    character,
    characterList: characters,
    background: character.slug
  });
});

app.listen(port, () => console.log(`listening on port ${port}`))