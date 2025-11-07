import supertest from 'supertest';
import app from '../../src/server'; 

const request = supertest(app);

describe('Product Endpoints', () => {
  let token: string;

  beforeAll(async () => {
    const res = await request.post('/users').send({
      firstname: 'Test',
      lastname: 'User',
      email: 'test@example.com',
      password: '123456'
    });
    token = res.body;
  });

  it('GET /products should return list of products', async () => {
    const res = await request
      .get('/products')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /products/:id should return a single product', async () => {
    const resAll = await request
      .get('/products')
      .set('Authorization', `Bearer ${token}`);
    const productId = resAll.body[0].id;

    const res = await request
      .get(`/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(productId);
  });

  it('POST /products should create a product', async () => {
    const res = await request
      .post('/products')
      .send({ name: 'New Product', price: 30 })
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.name).toBe('New Product');
    expect(res.body.price).toBe(50);
  });
});