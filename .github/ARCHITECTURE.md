# Architecture Documentation

## Overview
This is a webhook forwarding application built with Express.js and Firebase Firestore. It receives webhooks from Meta (WhatsApp/Instagram), stores them, and forwards them to registered webhook URLs.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Firebase Firestore
- **HTTP Client**: Axios
- **Environment**: dotenv

## Architecture Pattern
The application follows the **MVC (Model-View-Controller)** pattern with a service layer:

```
src/
├── config/           # Configuration files
│   └── firebase.js   # Firebase initialization
├── controllers/      # Request handlers
│   ├── webhookController.js
│   ├── metaWebhookController.js
│   └── forwardingController.js
├── services/         # Business logic
│   ├── webhookService.js
│   ├── metaWebhookService.js
│   └── forwardingService.js
├── routes/           # Route definitions
│   ├── webhookRoutes.js
│   ├── metaWebhookRoutes.js
│   └── forwardingRoutes.js
└── server.js         # Application entry point
```

## Core Components

### 1. Webhook Management System
**Purpose**: CRUD operations for webhook URLs

**Service**: `webhookService.js`
- Manages webhook configurations in Firestore collection `webhooks`
- Fields: `url`, `name`, `description`, `active`, `method`, `headers`, `createdAt`, `updatedAt`
- Validation for required fields (URL)

**Controller**: `webhookController.js`
- Handles HTTP requests for webhook CRUD
- Returns standardized JSON responses

**Routes**: `/webhooks`
- POST - Create webhook
- GET - List all webhooks
- GET /:id - Get by ID
- PUT/PATCH /:id - Update webhook
- DELETE /:id - Delete webhook

### 2. Meta Webhook Integration
**Purpose**: Receive and process webhooks from Meta platforms (WhatsApp, Instagram)

**Service**: `metaWebhookService.js`
- Verifies webhook subscription using `META_VERIFY_TOKEN`
- Stores incoming messages in `meta_messages` collection
- Tracks processing status

**Controller**: `metaWebhookController.js`
- GET: Webhook verification (responds to Meta's challenge)
- POST: Receives and processes incoming messages
- Automatically triggers forwarding to registered webhooks

**Routes**: `/meta/webhook`
- GET - Verification endpoint
- POST - Message receiver
- GET /messages - List received messages

### 3. Forwarding System
**Purpose**: Distribute received webhooks to registered URLs

**Service**: `forwardingService.js`
- Queries active webhooks (`active: true`)
- Forwards payloads using configured HTTP method and headers
- Async/non-blocking execution
- Loop prevention (skips URLs containing specified patterns)
- Configurable timeout (30 seconds)

**Controller**: `forwardingController.js`
- Manual testing endpoint
- Lists active webhooks

**Routes**: `/forwarding`
- POST /test - Manual forwarding test
- GET /active - List active webhooks

## Data Flow

### Receiving and Forwarding Messages
```
1. Meta sends POST → /meta/webhook
2. MetaWebhookController.receive()
   ├── Validates payload
   ├── Saves to Firestore (meta_messages)
   └── Calls ForwardingService.forwardToWebhooks()
3. ForwardingService
   ├── Queries active webhooks from Firestore
   ├── Filters out loop-prone URLs
   └── Axios POST to each webhook (async)
4. Returns 200 OK to Meta immediately
```

### Webhook Verification Flow
```
1. Meta sends GET → /meta/webhook?hub.mode=subscribe&hub.verify_token=...
2. MetaWebhookController.verify()
   ├── Compares token with META_VERIFY_TOKEN
   └── Returns hub.challenge if valid
3. Meta confirms subscription
```

## Firebase Collections

### `webhooks`
Stores registered webhook configurations
```javascript
{
  url: String (required),
  name: String,
  description: String,
  active: Boolean (default: true),
  method: String (default: 'POST'),
  headers: Object,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### `meta_messages`
Stores incoming messages from Meta
```javascript
{
  object: String,
  entry: Object,
  rawData: Object,
  receivedAt: String,
  processed: Boolean (default: false)
}
```

### `forwarding_logs` (optional)
Logs forwarding attempts for debugging

## Environment Variables

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
FIREBASE_BUCKET=

# Meta Webhook
META_VERIFY_TOKEN=your_verify_token_here

# Server
PORT=3000
```

## Key Design Decisions

### 1. Async Forwarding
- Forwarding happens asynchronously to prevent blocking
- Meta receives 200 OK immediately
- Individual webhook failures don't affect others

### 2. Loop Prevention
- Checks URL patterns before forwarding
- Prevents infinite forwarding loops
- Configurable skip patterns

### 3. Active/Inactive Webhooks
- Only webhooks with `active: true` receive forwards
- Allows temporary disabling without deletion

### 4. Flexible HTTP Configuration
- Supports custom methods (POST, PUT, etc.)
- Custom headers per webhook
- Useful for authentication tokens

### 5. Separation of Concerns
- Services handle business logic
- Controllers handle HTTP
- Routes define endpoints
- Clean dependency injection

## Scalability Considerations

- **Database**: Firestore auto-scales with load
- **Forwarding**: Async execution prevents bottlenecks
- **Error Handling**: Individual failures are isolated
- **Logging**: Console logs for debugging (consider external logging service)

## Security Considerations

- Token-based webhook verification
- Environment variables for sensitive data
- Firebase Admin SDK with service account
- Input validation on webhook creation

## Future Enhancements

1. Retry mechanism for failed forwards
2. Rate limiting on endpoints
3. Webhook signature verification
4. Dashboard for monitoring
5. Webhook delivery status tracking
6. Filtering/routing based on message content
