import express from 'express';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true })); // to read form input

app.get('/', (req, res) => {
    res.render('index', { joke: null });
});

app.post('/get-joke', async (req, res) => {
    const category = req.body.category || 'Any';
    const apiUrl = `https://v2.jokeapi.dev/joke/${category}`;

    try {
        const response = await axios.get(apiUrl);
        const joke = response.data;
        res.render('index', { joke });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Failed to load joke');
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
