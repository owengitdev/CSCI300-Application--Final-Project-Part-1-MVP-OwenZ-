const request = require('supertest');
const app = require('../app');


describe('Music API', () => {
    test('GET /api/music returns a list of songs', async () => {
    const response = await request(app).get('/api/music');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    });

    test('GET /api/music/:id return a song', async () => {
        expect(listResponse.status).toBe(200);
        expect(listResponse.body.length).toBeGreaterThan(0);

        const song = listResponse.body[0];
        const response = await request(app).get(`/api/music/${song.id}`);
        expect(response.status).toBe(200);
        expect(response.body).toMatchObject({ id: song.id });
    });
    test('GET /api/music/:id returns 404 for an unknown song', async () => {
    const response = await request(app).get('/api/music/not-a-real-song');

    expect(response.status).toBe(404);
  });

});