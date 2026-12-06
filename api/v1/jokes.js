const express = require('express')

const router = express.Router()

const jokes = [
  { id: 1, joke: 'Why did the scarecrow win an award?', punchline: 'Because he was outstanding in his field.' },
  { id: 2, joke: 'Why did the bicycle fall over?', punchline: 'Because it was two-tired.' },
  { id: 3, joke: 'What do you call a fake noodle?', punchline: 'An impasta.' },
  { id: 4, joke: 'Why don\'t skeletons fight each other?', punchline: 'They don\'t have the guts.' },
  { id: 5, joke: 'What do you call cheese that isn\'t yours?', punchline: 'Nacho cheese.' },
  { id: 6, joke: 'Why did the math book look sad?', punchline: 'Because it had too many problems.' },
  { id: 7, joke: 'What did the ocean say to the beach?', punchline: 'Nothing, it just waved.' },
  { id: 8, joke: 'Why can\'t you trust stairs?', punchline: 'They\'re always up to something.' }
]


router.get('/random-joke', (req, res) => {
  const index = Math.floor(Math.random() * jokes.length)
  res.json(jokes[index])
})

module.exports = router