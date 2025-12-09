const express = require('express')
const app = express()
const port = 5000

app.use(express.static('public'))
app.set('view engine', 'ejs')

app.get('/', (req, res) => {
    res.render('Home', {
        title: "Home Page"
    })
})
app.get('/about', (req, res) => {
    res.render('About', {
        title: "About Page"
    })
})
app.get('/services', (req, res) => {
    res.render('Services', {
        title: "services Page"
    })
})
app.get('/testimonials', (req, res) => {
    res.render('Testimonials', {
        title: "testimonials Page"
    })
})

app.listen(port, () => { console.log(`http://localhost:${port}`) })