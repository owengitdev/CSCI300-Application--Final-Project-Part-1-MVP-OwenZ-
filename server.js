const express = require('express'); 

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json()); 


let music = [];
let nextId = 1;


function isValidTrack(track) {
    return track &&
    
    typeof track.title === 'string' && track.title.trim() !== '' &&
    typeof track.artist === 'string' && track.artist.trim() !== ''

}


app.get('/api/music', (req, res) => {
    res.json.music
});


app.get('api/music/:id', (req, res) => {

    const track = music.find((item) => item.id === Number(req.params.id));

  if (!track) {
    return res.status(404).json({ error: 'Music track not found' });
  }

  res.json(track);
});


app.post('/api/music', (req, res) => {
  if (!isValidTrack(req.body)) {
    return res.status(400).json({ error: 'Title and artist are required' 
    });
}

  const track = {
    id: nextId++,
    title: req.body.title.trim(),
    artist: req.body.artist.trim(),
    album: typeof req.body.album === 'string' ? req.body.album.trim() : '',
    year: Number.isInteger(req.body.year) ? req.body.year : null

  }

  music.push(track);
  res.status(201).json(track);
});

app.put('api/music', (req, res) => {
    const index = music.findIndex((item) => item.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ error: 'Music track not found' });
    }

    if (!isValidTrack(req.body)) {
    return res.status(400).json({ error: 'Title and artist are required' });
    }
    music[index] = {
    id: music[index].id,
    title: req.body.title.trim(),
    artist: req.body.artist.trim(),
    album: typeof req.body.album === 'string' ? req.body.album.trim() : '',
    year: Number.isInteger(req.body.year) ? req.body.year : null
  };
    res.json(music[index]);
});


app.delete('api/music', (req, res) =>  {
    const index = music.findIndex((item) => item.id === Number(req.params.id));

    if (index === -1) {
    return res.status(404).json({ error: 'Music track not found' });
  }

  const deletedTrack = music.splice(index, 1)[0];
  res.json({ message: 'Music track deleted', track: deletedTrack });
  
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Music API listening on port ${PORT}`);
});
