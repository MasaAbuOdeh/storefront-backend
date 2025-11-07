import supertest from 'supertest';
import app from '../../src/server';

const request = supertest(app);

describe('Order Routes', () => {
  let token: string;
  let userId: number;
  let orderId: number;

  beforeAll(async () => {
    const resUser = await request.post('/users').send({
      firstname: 'Order',
      lastname: 'Teste',
      email: 'order@test.com',
      password: '123456'
    });
    token = resUser.body;

    const resList = await request.get('/users').set('Authorization', `Bearer ${token}`);
    userId = resList.body[0].id;
  });

  it('POST /orders - should create a new order for a user', async () => {
    const res = await request
      .post('/orders')
      .send({
        user_id: userId,
        status: 'active'
      })
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.user_id).toBe(userId);
    orderId = res.body.id;
  });

  it('GET /orders/:user_id - should return current order for user', async () => {
    const res = await request
      .get(`/orders/${userId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(orderId);
    expect(res.body.status).toBe('active');
  });
});