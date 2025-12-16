# Webhook Forwarding

Simple Express application for webhook forwarding built with TypeScript.

## Installation

```bash
npm install
```

## Usage

### Local Development

#### Development mode
```bash
npm run dev
```

#### Build
```bash
npm run build
```

#### Production mode
```bash
npm start
```

The server will start on port 3000 by default.

### API Documentation

Access the interactive Swagger documentation at:
- Local: `http://localhost:3000/api-docs`
- Docker: `http://localhost:3001/api-docs`

The Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas
- Interactive API testing
- Example payloads

### Docker

#### Production
```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

#### Development with hot reload
```bash
# Build and run development container
docker-compose -f docker-compose.dev.yml up

# Stop
docker-compose -f docker-compose.dev.yml down
```

#### Build image manually
```bash
# Production
docker build -t webhook-forwarding .

# Development
docker build -f Dockerfile.dev -t webhook-forwarding:dev .
```

## Endpoints

### General
- `GET /` - API info
- `GET /health` - Health check

### Webhooks CRUD
- `POST /webhooks` - Create a new webhook
  ```json
  {
    "url": "https://example.com/webhook",
    "name": "My Webhook",
    "description": "Description of webhook",
    "active": true,
    "method": "POST",
    "headers": {
      "Authorization": "Bearer token"
    }
  }
  ```
- `GET /webhooks` - List all webhooks (optional: `?limit=50`)
- `GET /webhooks/:id` - Get webhook by ID
- `PUT /webhooks/:id` - Update webhook (full update)
- `PATCH /webhooks/:id` - Update webhook (partial update)
- `DELETE /webhooks/:id` - Delete webhook

### Meta Webhook (WhatsApp/Instagram)
- `GET /meta/webhook` - Webhook verification (Meta validates this)
  - Query params: `hub.mode`, `hub.verify_token`, `hub.challenge`
- `POST /meta/webhook` - Receive messages from Meta (auto-forwards to registered webhooks)
- `GET /meta/webhook/messages` - List received messages

### Forwarding
- `POST /forwarding/test` - Test forwarding with custom payload
- `GET /forwarding/active` - List active webhooks that receive forwards

## Configuration

### Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_BUCKET=your-bucket

# Meta Webhook
META_VERIFY_TOKEN=your_verify_token_here

# Server
PORT=3000
```

### Meta Webhook Setup
1. Add `META_VERIFY_TOKEN` to your `.env` file
2. Configure webhook URL in Meta Developer Console: `https://your-domain.com/meta/webhook`
3. Use the same verify token in both places
4. Subscribe to desired events (messages, message_reads, etc.)

## Docker Deployment

The application includes multi-stage Docker builds for optimized production images:

- **Production**: Uses Alpine Linux for minimal image size (~150MB)
- **Development**: Includes hot reload with ts-node-dev
- **Health Checks**: Automatic container health monitoring
- **Security**: Runs as non-root user in production

### Docker Commands

```bash
# Production
docker-compose up -d                    # Start in background
docker-compose ps                       # Check status
docker-compose logs -f webhook-forwarding  # View logs
docker-compose restart                  # Restart services
docker-compose down                     # Stop and remove

# Development
docker-compose -f docker-compose.dev.yml up  # Start with hot reload
```
