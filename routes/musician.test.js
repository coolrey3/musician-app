const request = require('supertest');
const store = require('../store/datastore');
const initialStoreData = require('../store/data');
const Musician = require('../models/musician');

let musician;
let server;

beforeAll(done => {
  // initialize store
  musician = new Musician(store);
  musician.initStore(initialStoreData);
  server = require('../app');
  done();
});

afterAll(done => {
  server.close(done);
});

describe('Test suite for Musician store REST API', () => {

  test('Verify that store is initialized', () => {
    expect(musician).not.toBeNull();
    expect(musician).toBeInstanceOf(Musician);
  });

  test('It should fetch a musician via the GET method - success case', async () => {
    const res = await request(server).get('/musician/cobain');
    const responseBody = JSON.parse(res.text);
    expect(res.status).toEqual(200);
    expect(responseBody).not.toBeNull();
    expect(responseBody).toHaveProperty('firstName');
    expect(responseBody).toHaveProperty('lastName');
    expect(responseBody).toHaveProperty('genre');
  });

  test('It should fetch a musician via the GET method - error case', async () => {
    const res = await request(server).get('/musician/xxx');
    expect(res.status).toEqual(400);
    expect(res.body).toHaveProperty('errorMessage');
  });

  test('It should add a new musician via the PUT method - success case', async () => {
    const newMusician = {
      firstName: 'Bo',
      lastName: 'Hansson',
      genre: 'ROCK',
    };
    const res = await request(server).put('/musician/bo').send(newMusician);
    const responseBody = JSON.parse(res.text);
    expect(res.status).toEqual(200);
    expect(responseBody).not.toBeNull();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.id).toEqual('bo');
  });

  test('It should modify an existing musician via the PUT method - success case', async () => {
    // 'bo' was added in the previous test and firstName matches path id
    const updatedMusician = {
      firstName: 'Bo',
      lastName: 'Diddley',
      genre: 'ROCK',
    };
    const res = await request(server).put('/musician/bo').send(updatedMusician);
    const responseBody = JSON.parse(res.text);
    expect(res.status).toEqual(200);
    expect(responseBody).not.toBeNull();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.id).toEqual('bo');
  });

  test('It should add a new musician via the PUT method - error case (fails body validation)', async () => {
    const newMusician = {
      firstName: [],
      lastName: 'Hansson',
      genre: 'ROCK',
    };
    const res = await request(server).put('/musician/bo').send(newMusician);
    expect(res.status).toEqual(400);
  });

});
