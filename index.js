import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/profiles', (req, res) => {
    const profiles = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
    ];
    res.json(profiles);
});


app.get('/profile', (req, res) => {
    const profileId = parseInt(req.query.id, 10);
    const profiles = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
    ];
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
        res.status(200).json(profile);
    } else {
        res.status(404).send('Profile not found');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});