import express, { Request, Response } from 'express';
import verifyAuthToken from '../middleware/verifyAuthToken';
import { OrderProductsModel } from '../models/orderProducts';

const store = new OrderProductsModel();

const index = async (_req: Request, res: Response) => {
  try {
    const orderProducts = await store.index();
    res.json(orderProducts);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const show = async (req: Request, res: Response) => {
  try {
    const orderId = Number(req.params.orderId);
    const products = await store.show(orderId);
    res.json(products);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const create = async (req: Request, res: Response) => {
  try {
    const orderProduct = {
      order_id: req.body.order_id,
      product_id: req.body.product_id,
      quantity: req.body.quantity,
    };

    const newOrderProduct = await store.create(orderProduct);
    res.json(newOrderProduct);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

export const showOrderWithProducts = async (req: Request, res: Response) => {
  try {
    const order_id = Number(req.params.orderId);
    const products = await store.showWithDetails(order_id);
    res.json(products);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

const orderProductsRoutes = (app: express.Application) => {
  app.get('/order-products', verifyAuthToken, index);
  app.get('/order-products/:orderId', verifyAuthToken, showOrderWithProducts);
  app.post('/order-products', verifyAuthToken, create);
};

export default orderProductsRoutes;