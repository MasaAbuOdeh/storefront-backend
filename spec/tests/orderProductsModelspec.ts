import { OrderProductsModel, OrderProduct } from '../../src/models/orderProducts';
import client from '../../src/database';

const store = new OrderProductsModel();

describe('OrderProducts Model', () => {

  let orderProduct: OrderProduct;

  beforeAll(async () => {
    const conn = await client.connect();
    await conn.query('DELETE FROM order_items;');
    conn.release();
  });

  it('should create a new order product', async () => {
    orderProduct = await store.create({
      order_id: 1,
      product_id: 1,
      quantity: 3
    });

    expect(orderProduct).toBeDefined();
    expect(orderProduct.order_id).toBe(1);
    expect(orderProduct.product_id).toBe(1);
    expect(orderProduct.quantity).toBe(3);
  });

  it('should return all order products', async () => {
    const result = await store.index();

    expect(result.length).toBeGreaterThan(0);
    const first = result[0];
    expect(first.order_id).toBeDefined();
    expect(first.product_id).toBeDefined();
    expect(first.quantity).toBeDefined();
  });

  it('should return order products by order id', async () => {
    const result = await store.show(1);

    expect(result.length).toBeGreaterThan(0);
    result.forEach((item) => {
      expect(item.order_id).toBe(1);
      expect(item.product_id).toBeDefined();
      expect(item.quantity).toBeDefined();
    });
  });

});