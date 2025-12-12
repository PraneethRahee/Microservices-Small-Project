const express = require('express');
const bodyParser = require('body-parser');
const {randomBytes} = require('crypto');
const cors = require('cors');

const app = express();
const PORT = 4000;
app.use(bodyParser.json());
app.use(cors());

const posts = {
    1: { title: 'First Post', content: 'This is the content of the first post.' },
    2: { title: 'Second Post', content: 'This is the content of the second post.' },
}

app.get('/posts', (req, res) => {
    res.send(posts);
});

app.post('/posts', (req, res) => {
    const {title} = req.body;
    const id = randomBytes(4).toString('hex');
    posts[id] = {id, title};
    res.status(201).send(posts[id]);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});