# Product Specification

## Product Name
**Webhook Forwarding Service**

## Product Overview
A lightweight, scalable webhook management and forwarding service designed to receive webhooks from Meta platforms (WhatsApp, Instagram, Facebook) and intelligently distribute them to multiple registered endpoints. The service acts as a central hub for webhook orchestration with built-in persistence, monitoring, and management capabilities.

## Target Users
- **Developers**: Building multi-service architectures that need to receive the same webhook data
- **DevOps Teams**: Managing webhook distribution across environments (dev, staging, production)
- **SaaS Companies**: Integrating multiple third-party services with Meta platforms
- **Agencies**: Managing WhatsApp Business API integrations for multiple clients

## Core Value Proposition
- **Centralized Management**: Single endpoint to manage all webhook URLs
- **Reliability**: Persistent storage ensures no data loss
- **Flexibility**: Dynamic webhook registration without code changes
- **Observability**: Full visibility into received and forwarded messages

## Key Features

### 1. Webhook URL Management (CRUD)
**Description**: Complete lifecycle management for webhook endpoints

**Capabilities**:
- Register new webhook URLs with custom configurations
- Update webhook settings on-the-fly
- Soft enable/disable webhooks without deletion
- Delete webhooks when no longer needed
- View all registered webhooks with filtering

**Configuration Options**:
- **URL**: Target endpoint (required)
- **Name**: Human-readable identifier
- **Description**: Purpose documentation
- **Active Status**: Enable/disable forwarding
- **HTTP Method**: POST, PUT, PATCH, etc.
- **Custom Headers**: Authentication tokens, API keys
- **Timestamps**: Auto-tracked creation and updates

**Use Cases**:
- Adding new microservices to receive webhook data
- Temporarily disabling problematic endpoints
- Rotating authentication credentials
- Documentation and audit trails

### 2. Meta Webhook Integration
**Description**: Official Meta webhook receiver for all platform events

**Supported Platforms**:
- WhatsApp Business API
- Instagram Messaging
- Facebook Messenger
- Meta Business Suite events

**Webhook Verification**:
- Compliant with Meta's webhook verification protocol
- Token-based security validation
- Automatic challenge-response handling

**Event Types Processed**:
- Incoming messages (text, media, location, etc.)
- Message status updates (sent, delivered, read, failed)
- User interactions (reactions, replies)
- Account updates and notifications

**Data Handling**:
- Complete payload persistence in Firestore
- Structured storage with metadata
- Processing status tracking
- Query and retrieval capabilities

### 3. Intelligent Forwarding Engine
**Description**: Automatic distribution of webhooks to registered endpoints

**Key Features**:
- **Parallel Execution**: Non-blocking, asynchronous forwarding
- **Loop Prevention**: Automatic detection and skip of circular routes
- **Active Filtering**: Only forwards to enabled webhooks
- **Custom Configuration**: Respects per-webhook HTTP settings
- **Timeout Protection**: 30-second timeout per request

**Forwarding Behavior**:
- Triggers automatically when Meta webhook received
- Sends complete original payload
- Applies custom headers per endpoint
- Logs results for monitoring
- Continues on individual failures

**Error Handling**:
- Individual endpoint failures don't affect others
- Comprehensive error logging
- Non-blocking response to Meta (always 200 OK)

### 4. Health Monitoring & Testing
**Description**: Tools for validation and troubleshooting

**Endpoints**:
- **Health Check**: Server and database connectivity status
- **Active Webhooks**: View all forwarding destinations
- **Manual Test**: Send custom payloads for testing
- **Message History**: Review received Meta webhooks

## Technical Specifications

### API Endpoints Summary

**Webhook Management** (`/webhooks`)
- `POST /` - Create new webhook
- `GET /` - List all webhooks (with pagination)
- `GET /:id` - Get specific webhook details
- `PUT/PATCH /:id` - Update webhook configuration
- `DELETE /:id` - Remove webhook

**Meta Integration** (`/meta/webhook`)
- `GET /` - Webhook verification (Meta platform)
- `POST /` - Receive webhooks (Meta platform)
- `GET /messages` - View received messages

**Forwarding** (`/forwarding`)
- `POST /test` - Test forwarding with custom payload
- `GET /active` - List active forwarding destinations

**System** (`/`)
- `GET /` - API information
- `GET /health` - Health check

### Data Persistence
- **Storage**: Firebase Firestore (cloud-native NoSQL)
- **Collections**: `webhooks`, `meta_messages`, `forwarding_logs`
- **Backup**: Automatic with Firebase
- **Retention**: Configurable per collection

### Performance Characteristics
- **Response Time**: < 100ms for webhook receipt
- **Forwarding Latency**: Async, non-blocking
- **Concurrent Webhooks**: Unlimited (Firestore auto-scale)
- **Timeout**: 30 seconds per forwarding attempt

### Security Features
- Token-based webhook verification
- Environment variable configuration
- Firebase authentication
- HTTPS support (deployment dependent)
- Input validation on all endpoints

## User Workflows

### Setup Flow
1. Deploy service to hosting platform
2. Configure Firebase credentials in environment
3. Set Meta verify token
4. Register webhook URL in Meta Developer Console
5. Add first forwarding webhook via API

### Daily Operations
1. Meta sends webhook → Service receives and stores
2. Service automatically forwards to all active webhooks
3. Monitor via `/meta/webhook/messages` endpoint
4. Manage webhooks via CRUD endpoints as needed

### Troubleshooting Flow
1. Check health endpoint for connectivity
2. Review received messages via `/meta/webhook/messages`
3. Test forwarding manually via `/forwarding/test`
4. Verify active webhooks via `/forwarding/active`
5. Check service logs for detailed errors

## Deployment Requirements

**Minimum Requirements**:
- Node.js 16+ runtime
- Firebase project with Firestore enabled
- Public internet accessibility (for Meta webhooks)
- Environment variable support

**Recommended Setup**:
- Cloud hosting (Heroku, Railway, Google Cloud Run)
- Domain with SSL certificate
- Monitoring/logging service
- CI/CD pipeline

## Configuration

**Required Environment Variables**:
```
FIREBASE_PROJECT_ID
FIREBASE_CLIENT_EMAIL
FIREBASE_PRIVATE_KEY
META_VERIFY_TOKEN
```

**Optional**:
```
PORT (default: 3000)
```

## Use Case Examples

### Multi-Environment Distribution
**Scenario**: Development team needs WhatsApp messages in both staging and production

**Solution**:
- Register both staging and production URLs as webhooks
- Both environments receive all messages simultaneously
- Disable staging webhook during production testing

### Multi-Service Architecture
**Scenario**: E-commerce platform with separate services for orders, support, and analytics

**Solution**:
- Register webhook for each microservice
- Each service processes relevant data independently
- Centralized logging and monitoring

### Agency Management
**Scenario**: Agency managing WhatsApp for 10+ clients

**Solution**:
- Single Meta webhook endpoint
- Individual webhook URLs per client
- Client-specific header authentication
- Easy client onboarding/offboarding

## Limitations & Considerations

**Current Limitations**:
- No built-in retry mechanism for failed forwards
- Manual webhook URL management (no UI)
- Basic error reporting (console logs only)
- No message filtering or routing logic

**Best Practices**:
- Keep webhook endpoints responsive (< 5 seconds)
- Implement idempotency in receiving services
- Monitor active webhook count
- Regular log review for issues
- Use HTTPS for all webhook URLs

## Future Roadmap

**Phase 1** (Current):
- ✅ Webhook CRUD
- ✅ Meta integration
- ✅ Basic forwarding
- ✅ Firestore persistence

**Phase 2** (Planned):
- Retry mechanism with exponential backoff
- Webhook delivery status dashboard
- Rate limiting and throttling
- Advanced filtering rules

**Phase 3** (Future):
- Web UI for management
- Webhook signature verification
- Message transformation/mapping
- Analytics and reporting
- Multi-platform support (Twilio, Slack, etc.)

## Support & Documentation

- **README.md**: Quick start guide
- **ARCHITECTURE.md**: Technical implementation details
- **API Documentation**: Available via endpoints
- **Environment Setup**: Documented in README

## Success Metrics

- **Reliability**: 99.9% uptime
- **Latency**: < 100ms webhook acceptance
- **Throughput**: Handle 1000+ webhooks/minute
- **Data Integrity**: Zero message loss
