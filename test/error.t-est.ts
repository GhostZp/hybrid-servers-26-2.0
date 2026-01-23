import app from '../src/app';
import request from 'supertest';
import {Article, Author} from '../src/types/LocalTypes';
import randomstring from 'randomstring';

// test that server is running
describe('GET /api/v1', () => {
  it('should return 200 OK', async () => {
    await request(app).get('/').expect(200);
  });
});

describe('Testing authors endpoint errors', () => {
  // Test GET /authors/:id with non-existing id
  it('GET /authors/:id with non-existing id should return 404', async () => {
    try {
      const Response = await request(app).get('/api/v1/authors/99999')
      .expect(404);
      expect(Response.body).toHaveProperty('error', 'Author not found');
    } catch (error) {
      console.error('Get non-existing author test failed:', error);
      throw error;
    }
  });
});
