import supertest from 'supertest';
import app from '../../src/server'; 

const request = supertest(app);

describe('User Routes', () => {
  let token: string;

  it('POST /users - should create a user and return a JWT', async () => {
    const res = await request.post('/users').send({
      firstname: 'Route',
      lastname: 'Tester',
      email: 'route@test.com',
      password: 'password123'
    });

    expect(res.status).toBe(200);
    expect(res.body).toBeDefined(); 
    token = res.body; 
  });

  it('GET /users - should return a list of users with valid JWT', async () => {
    const res = await request
      .get('/users')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /users/:id - should return a specific user with valid JWT', async () => {
    const resList = await request
      .get('/users')
      .set('Authorization', `Bearer ${token}`);

    const userId = resList.body[0].id;

    const res = await request
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(userId);
  });
});