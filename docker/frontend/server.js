const express = require('express');
const bodyParser = require('body-parser');
const fetch = (...args) => import('node-fetch').then(({ default: f }) => f(...args));
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// show form
app.get('/', (req, res) => {
  res.render('form');
});

// receive form submit from browser, then forward to Flask backend
app.post('/submit', async (req, res) => {
  try {
    const backendUrl = process.env.BACKEND_URL || 'http://backend:5000/submit';

    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.status(response.status).send(
      `<h2>Backend response</h2><pre>${JSON.stringify(data,null,2)}</pre><p><a href="/">Back</a></p>`
    );
  } catch (err) {
    console.error('Error forwarding to backend:', err);
    res.status(500).send('Error contacting backend');
  }
});

app.listen(PORT, () => console.log(`Frontend running on port ${PORT}`));

