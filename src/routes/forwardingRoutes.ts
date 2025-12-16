import express, { Router } from 'express';
import ForwardingController from '../controllers/forwardingController';
/**
 * @swagger
 * 
 * /forwarding/active:
 *   get:
 *     summary: List active webhooks
 *     tags: [Forwarding]
 *     responses:
 *       200:
 *         description: List of active webhooks
 */

function createForwardingRoutes(forwardingController: ForwardingController): Router {
  const router = express.Router();
  
  // List active webhooks
  router.get('/active', (req, res) => forwardingController.listActiveWebhooks(req, res));

  return router;
}

export default createForwardingRoutes;
