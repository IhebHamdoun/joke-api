const button = document.querySelector('#get-joke')
const jokeElement = document.querySelector('#joke')
const punchlineElement = document.querySelector('#punchline')


button.addEventListener('click', async () => {
    
  const response = await fetch('/api/v1/random-joke')
  const { joke, punchline } = await response.json()

  jokeElement.textContent = joke
  punchlineElement.textContent = punchline

})