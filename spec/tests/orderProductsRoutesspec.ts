import supertest from 'supertest';
import app from '../../src/server';
import { OrderProduct } from '../../src/models/orderProducts';

const request = supertest(app);

describe('OrderProducts Routes', () => {
  let token: string;
  let orderId: number;
  let productId: number;

  beforeAll(async () => {
    const resUser = await request.post('/users').send({
      firstname: 'product',
      lastname: 'Teste',
      email: 'cart@test.com',
      password: '123456'
    });
    token = resUser.body;

    const resOrder = await request
      .post('/orders')
      .send({ user_id: 1, status: 'active' })
      .set('Authorization', `Bearer ${token}`);

    orderId = resOrder.body.id;

    const resProduct = await request
      .post('/products')
      .send({ name: 'Test Product', price: 99.99, category: 'Test' })
      .set('Authorization', `Bearer ${token}`);

    productId = resProduct.body.id;
  });

  it('POST /order-products - should add product to order', async () => {
    const res = await request
      .post('/order-products')
      .send({
        order_id: orderId,
        product_id: productId,
        quantity: 2
      })
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.order_id).toBe(orderId);
    expect(res.body.product_id).toBe(productId);
    expect(res.body.quantity).toBe(2);
  });

  it('GET /order-products/:order_id - should return all products in the order', async () => {
    const res = await request
      .get(`/order-products/${orderId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    res.body.forEach((item: OrderProduct) => {
      expect(item.order_id).toBe(orderId);
      expect(item.product_id).toBeDefined();
      expect(item.quantity).toBeDefined();
    });
  });
});