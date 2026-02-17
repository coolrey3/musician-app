/**
 * Smoke tests — verify the app starts and core routes respond.
 */
const request = require('supertest');

let server;

beforeEach(() => {
  // Fresh server instance per test to avoid port conflicts
  jest.resetModules();
  server = require('../app');
});

afterEach(done => {
  server.close(done);
});

describe('Smoke Tests', () => {
  test('Health check endpoint returns 200', async () => {
    const res = await request(server).get('/musician/health');
    expect(res.status).toBe(200);
    expect(res.text).toContain('ok');
  });

  test('GET /musician/all returns all musicians', async () => {
    const res = await request(server).get('/musician/all');
    expect(res.status).toBe(200);
    expect(res.body).toBeDefined();
    expect(typeof res.body).toBe('object');
  });

  test('GET /musician/:id returns a known musician', async () => {
    const res = await request(server).get('/musician/coltrane');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('firstName', 'John');
    expect(res.body).toHaveProperty('lastName', 'Coltrane');
  });

  test('GET /musician/:id returns 400 for unknown musician', async () => {
    const res = await request(server).get('/musician/nobody');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('errorMessage');
  });

  test('PUT /musician/:id adds a new musician', async () => {
    const newMusician = { firstName: 'Miles', lastName: 'Davis', genre: 'JAZZ' };
    const res = await request(server).put('/musician/miles').send(newMusician);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', 'miles');
  });

  test('PUT /musician/:id returns 400 for invalid body', async () => {
    const badMusician = { firstName: [], lastName: 'Davis', genre: 'JAZZ' };
    const res = await request(server).put('/musician/miles').send(badMusician);
    expect(res.status).toBe(400);
  });

  test('DELETE /musician/:id removes a musician', async () => {
    const res = await request(server).delete('/musician/cobain');
    expect(res.status).toBe(200);
  });
});
