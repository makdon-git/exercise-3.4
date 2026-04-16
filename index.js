const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Exercise 3.4 - UPDATED v2.0!'));
app.listen(3000, () => console.log('Running on port 3000'));