process.env.JWT_SECRET = 'test-secret';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';

jest.mock('../src/config/db', () => ({
  pool: {
    query: jest.fn(async () => [[{
      id: 1,
      name: 'Produit de test',
      price: '10.00',
      stock: 5,
      category_id: null
    }]]),
    execute: jest.fn(async () => [[{
      id: 1,
      name: 'Produit de test',
      price: '10.00',
      stock: 5,
      category_id: null
    }]]),
    getConnection: jest.fn()
  },
  testConnection: jest.fn(async () => {})
}));

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../index');
const { pool } = require('../src/config/db');

afterEach(() => {
  jest.clearAllMocks();
  delete process.env.BENCHMARK_MODE;
});

describe('Cas limites HTTP et sécurité', () => {
  test('un JSON mal formé renvoie 400', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email":');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      success: false,
      message: 'Corps de la requête JSON invalide'
    });
  });

  test('un JWT invalide est refusé avec 403', async () => {
    const response = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer jeton-invalide');

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
  });

  test('un refresh token absent renvoie 401', async () => {
    const response = await request(app)
      .post('/api/auth/refresh')
      .send({});

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Refresh token manquant');
  });

  test('un utilisateur standard ne peut pas créer une catégorie', async () => {
    const token = jwt.sign(
      { id: 2, username: 'client', role: 'user', type: 'access' },
      'test-secret'
    );

    const response = await request(app)
      .post('/api/categories')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Accessoires' });

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
  });

  test('une erreur de contrainte SQL est exposée comme conflit HTTP', async () => {
    process.env.BENCHMARK_MODE = 'true';
    pool.execute.mockRejectedValueOnce({ code: 'ER_DUP_ENTRY' });

    const response = await request(app)
      .post('/api/products')
      .send({ name: 'Produit dupliqué', price: 10, stock: 1 });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: 'Cette valeur existe déjà'
    });
  });
});

