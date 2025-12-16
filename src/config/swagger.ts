import swaggerJsdoc from 'swagger-jsdoc';


const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Webhook Forwarding API',
            version: '1.0.0',
            description: 'API for managing webhooks and forwarding Meta platform events (WhatsApp, Instagram, Facebook)',
            contact: {
                name: 'API Support',
            },
        },
        servers: [
            {
                url: process.env.STAGING_URL || 'https://databases-staging.cubiq.com.br',
                description: 'Environment server (from env)',
            },
            {
                url: `http://localhost:7007`,
                description: 'Local development server',
            },
        ],
        tags: [
            {
                name: 'System',
                description: 'System health and information endpoints',
            },
            {
                name: 'Webhooks',
                description: 'Webhook URL management (CRUD operations)',
            },
            {
                name: 'Meta Webhook',
                description: 'Meta platform webhook integration (WhatsApp, Instagram)',
            },
            {
                name: 'Forwarding',
                description: 'Webhook forwarding operations',
            },
        ],
        components: {
            schemas: {
                Webhook: {
                    type: 'object',
                    required: ['url'],
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Webhook unique identifier',
                        },
                        url: {
                            type: 'string',
                            format: 'uri',
                            description: 'Target webhook URL',
                            example: 'https://example.com/webhook',
                        },
                        name: {
                            type: 'string',
                            description: 'Human-readable webhook name',
                            example: 'Production API',
                        },
                        description: {
                            type: 'string',
                            description: 'Webhook purpose description',
                            example: 'Main production webhook for customer service',
                        },
                        active: {
                            type: 'boolean',
                            description: 'Whether webhook is active',
                            default: true,
                        },
                        method: {
                            type: 'string',
                            description: 'HTTP method to use',
                            enum: ['POST', 'PUT', 'PATCH'],
                            default: 'POST',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Creation timestamp',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp',
                        },
                    },
                },
                WebhookInput: {
                    type: 'object',
                    required: ['url'],
                    properties: {
                        url: {
                            type: 'string',
                            format: 'uri',
                            description: 'Target webhook URL',
                            example: 'https://example.com/webhook',
                        },
                        name: {
                            type: 'string',
                            description: 'Human-readable webhook name',
                            example: 'Production API',
                        },
                        description: {
                            type: 'string',
                            description: 'Webhook purpose description',
                        },
                        active: {
                            type: 'boolean',
                            description: 'Whether webhook is active',
                            default: true,
                        },
                        method: {
                            type: 'string',
                            description: 'HTTP method to use',
                            enum: ['POST', 'PUT', 'PATCH'],
                            default: 'POST',
                        },
                    },
                },
                MetaMessage: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Message unique identifier',
                        },
                        object: {
                            type: 'string',
                            description: 'Meta object type',
                            example: 'whatsapp_business_account',
                        },
                        entry: {
                            type: 'object',
                            description: 'Meta webhook entry data',
                        },
                        rawData: {
                            type: 'object',
                            description: 'Complete raw payload from Meta',
                        },
                        receivedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Message received timestamp',
                        },
                        processed: {
                            type: 'boolean',
                            description: 'Whether message has been processed',
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        error: {
                            type: 'string',
                            description: 'Error message',
                        },
                    },
                },
                Success: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            description: 'Operation success status',
                        },
                        data: {
                            type: 'object',
                            description: 'Response data',
                        },
                    },
                },
            },
        },
    },
    apis: [
        './src/routes/*.ts',
        './src/controllers/*.ts',
        './dist/routes/*.js',
        './dist/controllers/*.js',
    ],
};

export const swaggerSpec = swaggerJsdoc(options);