const express = require('express');
const bodyParser = require('body-parser');
const {randomBytes} = require('crypto');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 4000;
app.use(bodyParser.json());
app.use(cors());

const posts = {}

app.get('/posts', (req, res) => {
    res.send(posts);
});

app.post('/posts', async (req, res) => {
    const {title} = req.body;
    const id = randomBytes(4).toString('hex');
    posts[id] = {id, title};
    await axios.post('http://localhost:4005/events', {
        type: 'PostCreated',
        data: {id, title}
    }).catch(err => console.log(err));
    res.status(201).send(posts[id]);
});

app.post('/events', (req, res) => {
    console.log('Received Event:', req.body.type);
    res.send({});
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});