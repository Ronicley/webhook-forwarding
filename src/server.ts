import 'dotenv/config';
import express, { Request, Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { initializeFirebase } from './config/firebase';
import WebhookService from './services/webhookService';
import WebhookController from './controllers/webhookController';
import createWebhookRoutes from './routes/webhookRoutes';
import MetaWebhookController from './controllers/metaWebhookController';
import createMetaWebhookRoutes from './routes/metaWebhookRoutes';
import ForwardingService from './services/forwardingService';
import ForwardingController from './controllers/forwardingController';
import createForwardingRoutes from './routes/forwardingRoutes';

const app = express();
const PORT = process.env.PORT || 7007;

// Initialize Firebase
const db = initializeFirebase();

// Initialize Services and Controllers
const webhookService = new WebhookService(db);
const webhookController = new WebhookController(webhookService);

const forwardingService = new ForwardingService(db);
const forwardingController = new ForwardingController(forwardingService);

const metaWebhookController = new MetaWebhookController(forwardingService);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Basic CORS to allow Swagger UI and external calls
app.use((req: Request, res: Response, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Webhook Forwarding API',
}));

// Swagger JSON for debugging/verification
app.get('/api-docs.json', (_req: Request, res: Response) => {
  res.json(swaggerSpec);
});

// Routes
app.get('/', (_req: Request, res: Response) => {
  res.json({ 
    message: 'Webhook Forwarding API',
    documentation: '/api-docs',
  });
});

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'OK', firebase: 'connected' });
});

// Webhook routes
app.use('/webhooks', createWebhookRoutes(webhookController));

// Meta webhook routes (WhatsApp, Instagram, etc)
app.use('/meta/webhook', createMetaWebhookRoutes(metaWebhookController));

// Forwarding routes
app.use('/forwarding', createForwardingRoutes(forwardingController));

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
