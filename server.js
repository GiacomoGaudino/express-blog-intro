const express = require("express")
const app = express()
const PORT = 3000

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.send('Server del mio blog')
})

app.listen(PORT, () => {
    console.log(`Server in ascolto sulla porta http://localhost:${PORT}`);
})

const blog = [
    {
        titolo: 'Ciambellone',
        contenuto: 'Un classico dolce da colazione soffice e profumato. Perfetto da gustare con un cappuccino o una tazza di tè.',
        immagine: '/images/ciambellone.jpeg',
        tags: ['dolce', 'colazione', 'ciambellone']
    },
    {
        titolo: 'Cracker alla barbabietola',
        contenuto: 'Cracker croccanti e colorati a base di barbabietola, ideali come snack salutare o per accompagnare hummus e formaggi.',
        immagine: '/images/cracker_barbabietola.jpeg',
        tags: ['snack', 'barbabietola', 'salutare']
    },
    {
        titolo: 'Pane fritto dolce',
        contenuto: 'Delizioso pane dolce fritto, morbido dentro e dorato fuori, da servire con miele, marmellata o zucchero a velo.',
        immagine: '/images/pane_fritto_dolce.jpeg',
        tags: ['dolce', 'pane', 'fritto']
    },
    {
        titolo: 'Pasta con barbabietola',
        contenuto: 'Pasta cremosa con barbabietola, ricotta e noci: un piatto elegante e sano, dal colore vivace e dal sapore delicato.',
        immagine: '/images/pasta_barbabietola.jpeg',
        tags: ['pasta', 'barbabietola', 'vegetariano']
    },
    {
        titolo: 'Torta paesana',
        contenuto: 'Torta rustica tipica della tradizione, ricca di frutta secca, cioccolato e spezie, perfetta per le feste o una merenda speciale.',
        immagine: '/images/torta_paesana.jpeg',
        tags: ['dolce', 'tradizione', 'rustica']
    }
];

app.get('/bacheca', (req, res) => {
    res.json(blog)
})

