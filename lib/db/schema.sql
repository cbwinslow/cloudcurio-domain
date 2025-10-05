/*
Cloud Puzzles Database Schema
This schema defines the tables and relationships for the Cloud Puzzles platform.
*/

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "vector" schema extensions;

-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User API keys table
CREATE TABLE user_api_keys (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL, -- 'openai', 'anthropic', etc.
  encrypted_key TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- External database connections table
CREATE TABLE external_dbs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'postgresql', 'mysql', 'mongodb'
  connection_string TEXT NOT NULL,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  database_name TEXT NOT NULL,
  username TEXT NOT NULL,
  password TEXT NOT NULL, -- Should be encrypted in real implementation
  ssl BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_connected TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'active' -- 'active', 'inactive', 'error'
);

-- Research sessions table
CREATE TABLE research_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  query TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT DEFAULT 'active' -- 'active', 'archived'
);

-- Research sources table
CREATE TABLE research_sources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES research_sessions(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT,
  snippet TEXT,
  relevance_score REAL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crawled content table
CREATE TABLE crawled_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  title TEXT,
  content TEXT,
  word_count INTEGER,
  crawled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  metadata JSONB
);

-- Vector embeddings table for research content
CREATE TABLE research_embeddings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content_id UUID, -- Can reference either research_sources.id or crawled_content.id
  content_type TEXT, -- 'source', 'crawled', 'blog_post', etc.
  content TEXT NOT NULL,
  embedding vector(1536), -- Assuming OpenAI's ada-002 embedding size
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Knowledge base items table
CREATE TABLE knowledge_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  content_type TEXT, -- 'research', 'crawled', 'custom'
  source_reference TEXT, -- URL, research session ID, etc.
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vector embeddings for knowledge base
CREATE TABLE knowledge_embeddings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  knowledge_item_id UUID REFERENCES knowledge_items(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  embedding vector(1536), -- Assuming OpenAI's ada-002 embedding size
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blog posts table
CREATE TABLE blog_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  status TEXT DEFAULT 'draft', -- 'draft', 'published', 'archived'
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  tags TEXT[],
  seo_title TEXT,
  seo_description TEXT,
  view_count INTEGER DEFAULT 0
);

-- Vector embeddings for blog posts
CREATE TABLE blog_embeddings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  blog_post_id UUID REFERENCES blog_posts(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  embedding vector(1536), -- Assuming OpenAI's ada-002 embedding size
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- API usage tracking
CREATE TABLE api_usage (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  service TEXT NOT NULL,
  base_cost DECIMAL(10, 6) NOT NULL,
  platform_fee DECIMAL(10, 6) NOT NULL,
  total_cost DECIMAL(10, 6) NOT NULL,
  tokens_used INTEGER,
  usage_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for vector similarity search
CREATE INDEX research_embeddings_embedding_idx ON research_embeddings USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX knowledge_embeddings_embedding_idx ON knowledge_embeddings USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);
CREATE INDEX blog_embeddings_embedding_idx ON blog_embeddings USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Create indexes for performance
CREATE INDEX idx_blog_posts_slug_status ON blog_posts(slug, status);
CREATE INDEX idx_blog_posts_published_at ON blog_posts(published_at) WHERE status = 'published';
CREATE INDEX idx_blog_posts_user_id ON blog_posts(user_id);
CREATE INDEX idx_external_dbs_user_id ON external_dbs(user_id);

-- Enable Row Level Security (RLS) for user data isolation
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE external_dbs ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE crawled_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_embeddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_embeddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_embeddings ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_usage ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own data" ON users FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own API keys" ON user_api_keys FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own API keys" ON user_api_keys FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own API keys" ON user_api_keys FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own API keys" ON user_api_keys FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own external DBs" ON external_dbs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own external DBs" ON external_dbs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own external DBs" ON external_dbs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own external DBs" ON external_dbs FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own research sessions" ON research_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own research sessions" ON research_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own research sessions" ON research_sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own research sessions" ON research_sessions FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own research sources" ON research_sources FOR SELECT USING (auth.uid() = (SELECT user_id FROM research_sessions WHERE id = session_id));
CREATE POLICY "Users can insert own research sources" ON research_sources FOR INSERT WITH CHECK (auth.uid() = (SELECT user_id FROM research_sessions WHERE id = session_id));
CREATE POLICY "Users can update own research sources" ON research_sources FOR UPDATE USING (auth.uid() = (SELECT user_id FROM research_sessions WHERE id = session_id));
CREATE POLICY "Users can delete own research sources" ON research_sources FOR DELETE USING (auth.uid() = (SELECT user_id FROM research_sessions WHERE id = session_id));

CREATE POLICY "Users can view own crawled content" ON crawled_content FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own crawled content" ON crawled_content FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own crawled content" ON crawled_content FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own crawled content" ON crawled_content FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own research embeddings" ON research_embeddings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own research embeddings" ON research_embeddings FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own research embeddings" ON research_embeddings FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own research embeddings" ON research_embeddings FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own knowledge items" ON knowledge_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own knowledge items" ON knowledge_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own knowledge items" ON knowledge_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own knowledge items" ON knowledge_items FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own knowledge embeddings" ON knowledge_embeddings FOR SELECT USING (auth.uid() = (SELECT user_id FROM knowledge_items WHERE id = knowledge_item_id));
CREATE POLICY "Users can insert own knowledge embeddings" ON knowledge_embeddings FOR INSERT WITH CHECK (auth.uid() = (SELECT user_id FROM knowledge_items WHERE id = knowledge_item_id));
CREATE POLICY "Users can update own knowledge embeddings" ON knowledge_embeddings FOR UPDATE USING (auth.uid() = (SELECT user_id FROM knowledge_items WHERE id = knowledge_item_id));
CREATE POLICY "Users can delete own knowledge embeddings" ON knowledge_embeddings FOR DELETE USING (auth.uid() = (SELECT user_id FROM knowledge_items WHERE id = knowledge_item_id));

CREATE POLICY "Users can view own blog posts" ON blog_posts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own blog posts" ON blog_posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own blog posts" ON blog_posts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own blog posts" ON blog_posts FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own blog embeddings" ON blog_embeddings FOR SELECT USING (auth.uid() = (SELECT user_id FROM blog_posts WHERE id = blog_post_id));
CREATE POLICY "Users can insert own blog embeddings" ON blog_embeddings FOR INSERT WITH CHECK (auth.uid() = (SELECT user_id FROM blog_posts WHERE id = blog_post_id));
CREATE POLICY "Users can update own blog embeddings" ON blog_embeddings FOR UPDATE USING (auth.uid() = (SELECT user_id FROM blog_posts WHERE id = blog_post_id));
CREATE POLICY "Users can delete own blog embeddings" ON blog_embeddings FOR DELETE USING (auth.uid() = (SELECT user_id FROM blog_posts WHERE id = blog_post_id));

CREATE POLICY "Users can view own API usage" ON api_usage FOR SELECT USING (auth.uid() = user_id);