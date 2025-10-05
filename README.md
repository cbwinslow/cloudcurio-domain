# CloudPuzzles.cc

CloudPuzzles.cc is an advanced AI-powered research and content generation platform that combines multiple AI tools with a sophisticated blog system, deep research capabilities, and knowledge management features.

## Features

- **AI-Powered Blog System**: Generate content with AI using customizable settings for length, tone, detail level, and target audience
- **Deep Research Tool**: AI-powered research with source citations and verification
- **Web Crawler Integration**: Extract and process content from websites using Crawl4AI
- **Knowledge Base System**: Organize and connect your research with vector search capabilities
- **Documentation Gatherer**: Collect software documentation using Model Context Protocol (MCP)
- **External Database Connections**: Link your own PostgreSQL, MySQL, or MongoDB databases
- **RAG-Powered Chatbot**: AI assistant with access to your content (blog posts, research, knowledge base)
- **Monetization System**: API key management with usage tracking and billing

## Tech Stack

- **Frontend**: Next.js 14+, TypeScript, Tailwind CSS
- **Backend**: Next.js API routes, Supabase Edge Functions
- **Database**: Supabase (PostgreSQL + pgvector for vector storage)
- **Authentication**: Supabase Auth
- **AI Services**: Integration with OpenAI, Anthropic, Google, and other providers
- **Vector Database**: pgvector on Supabase for semantic search
- **UI Components**: shadcn/ui

## Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/cloudpuzzles.cc.git
cd cloudpuzzles.cc
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Supabase credentials to `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Run the development server:
```bash
npm run dev
```

## Architecture

The platform follows a modular architecture with:

- **lib/**: Core services for database, monetization, and RAG functionality
- **components/**: Reusable UI components
- **app/**: Next.js 14 App Router pages
- **services/**: Business logic and API integrations

## Database Schema

The platform uses a comprehensive Supabase schema with tables for:
- Users and authentication
- API key management
- External database connections
- Research sessions and sources
- Blog posts with SEO optimization
- Knowledge base items
- Vector embeddings for semantic search
- API usage tracking

## API Key Management

Users can connect their own API keys for AI services (OpenAI, Anthropic, Google, etc.) which are used to power the platform's AI features. The system adds a markup fee on top of the base API costs.

## RAG Implementation

The Retrieval-Augmented Generation (RAG) system indexes blog posts, research content, and knowledge base items in vector databases for semantic search capabilities. The chatbot uses this system to provide contextually relevant responses based on your content.

## External Database Integration

Users can connect their own databases (PostgreSQL, MySQL, MongoDB) to enhance the platform with private data, enabling advanced RAG capabilities and custom knowledge bases.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.