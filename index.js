const express = require('express')
const app = express()
app.use(express.json())

app.get('/cardapio', function(req, res) {
    res.send(cardapio)
})

app.get('/cardapio/:id', function(req, res) {
    const id = req.params.id
    res.send(cardapio[id - 1])
})

app.post('/cardapio', (req, res) => {
    const nomeCardapio = req.body.nome
    cardapio.push(nomeCardapio)
    res.send(nomeCardapio)
})

app.delete('/cardapio', (req, res) => {
    const nomeCardapio = req.body.nome
    cardapio.push(nomeCardapio)
    res.send(nomeCardapio)
})


app.listen(3000)