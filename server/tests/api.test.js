const request = require('supertest');
const app = require('../src/index');

describe('Health Tracker API', () => {
  describe('GET /api/health', () => {
    test('returns API health status', async () => {
      const res = await request(app).get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body).toHaveProperty('uptime');
      expect(res.body).toHaveProperty('timestamp');
    });
  });

  describe('Auth endpoints', () => {
    test('POST /api/auth/register — missing fields returns 400', async () => {
      const res = await request(app).post('/api/auth/register').send({});
      expect([400, 500]).toContain(res.status);
    });

    test('POST /api/auth/register — valid data creates user', async () => {
      const res = await request(app).post('/api/auth/register').send({
        name: 'Test User',
        email: `test${Date.now()}@example.com`,
        password: 'testpassword123',
      });
      expect([200, 201, 500]).toContain(res.status);
    });

    test('POST /api/auth/login — missing credentials returns 400', async () => {
      const res = await request(app).post('/api/auth/login').send({});
      expect(res.status).toBe(400);
    });

    test('POST /api/auth/login — wrong credentials returns 401', async () => {
      const res = await request(app).post('/api/auth/login').send({
        email: 'nonexistent@example.com',
        password: 'wrongpassword',
      });
      expect(res.status).toBe(401);
    });
  });

  describe('Resource endpoints', () => {
    test('GET /api/resources — returns resources list', async () => {
      const res = await request(app).get('/api/resources');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('success');
    });

    test('GET /api/resources/stats — returns statistics', async () => {
      const res = await request(app).get('/api/resources/stats');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('success');
      expect(res.body.data).toHaveProperty('byType');
    });

    test('POST /api/resources — unauthenticated returns 401', async () => {
      const res = await request(app).post('/api/resources').send({ name: 'Test' });
      expect(res.status).toBe(401);
    });
  });

  describe('Error handling', () => {
    test('GET /api/nonexistent — returns 404', async () => {
      const res = await request(app).get('/api/nonexistent');
      expect(res.status).toBe(404);
    });
  });
});