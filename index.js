const express = require('express');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static('Public'))

app.set('view engine', 'ejs')

app.get('/', (req, res) =>{
    res.render('index')
})
app.get('/about', (req, res) =>{
    res.send('thsis is about page')
})
app.get('/blog', (req, res) =>{
    res.send('this is blog page')
})

app.post('/get-form-data', (req, res) =>{
    console.log(req.body);
    res.send('Complete')
})

app.listen(2000)