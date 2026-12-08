-- Reflectra Initial PostgreSQL Schema (Flyway V1)
-- Mirrored in backend/src/main/resources/db/migration/V1__init_schema.sql

CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(32) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE user_profiles (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    preferred_language VARCHAR(32) NOT NULL DEFAULT 'en-IN',
    timezone VARCHAR(64) NOT NULL DEFAULT 'Asia/Kolkata',
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE user_consents (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    cloud_ai_consent BOOLEAN NOT NULL DEFAULT FALSE,
    voice_transcription_consent BOOLEAN NOT NULL DEFAULT FALSE,
    privacy_policy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
    consent_updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE user_settings (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    theme VARCHAR(16) NOT NULL DEFAULT 'dark',
    private_mode BOOLEAN NOT NULL DEFAULT FALSE,
    weekly_reflection_notifications BOOLEAN NOT NULL DEFAULT TRUE,
    reminder_time VARCHAR(16),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE journal_entries (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title_encrypted TEXT NOT NULL,
    content_encrypted TEXT NOT NULL,
    mood_rating INTEGER CHECK (mood_rating IS NULL OR (mood_rating >= 1 AND mood_rating <= 5)),
    sleep_tag VARCHAR(64),
    exercise_tag VARCHAR(64),
    tags_json TEXT NOT NULL DEFAULT '[]',
    is_draft BOOLEAN NOT NULL DEFAULT FALSE,
    source VARCHAR(16) NOT NULL DEFAULT 'TYPED',
    analysis_status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_journal_entries_user_created ON journal_entries(user_id, created_at DESC);
CREATE INDEX idx_journal_entries_status ON journal_entries(analysis_status);

CREATE TABLE mood_analyses (
    id UUID PRIMARY KEY,
    entry_id UUID NOT NULL UNIQUE REFERENCES journal_entries(id) ON DELETE CASCADE,
    primary_emotion VARCHAR(64),
    intensity INTEGER CHECK (intensity IS NULL OR (intensity >= 1 AND intensity <= 5)),
    themes_json TEXT NOT NULL DEFAULT '[]',
    summary_encrypted TEXT,
    reflection_question_encrypted TEXT,
    suggestion_encrypted TEXT,
    distress_flagged BOOLEAN NOT NULL DEFAULT FALSE,
    distress_message TEXT,
    model_used VARCHAR(128),
    error_message TEXT,
    analyzed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_mood_analyses_emotion ON mood_analyses(primary_emotion);

CREATE TABLE weekly_reflections (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    week_start_date DATE NOT NULL,
    week_end_date DATE NOT NULL,
    emotional_overview_encrypted TEXT NOT NULL,
    common_themes_json TEXT NOT NULL DEFAULT '[]',
    positive_patterns_json TEXT NOT NULL DEFAULT '[]',
    difficult_moments_json TEXT NOT NULL DEFAULT '[]',
    reflection_questions_json TEXT NOT NULL DEFAULT '[]',
    supportive_suggestions_json TEXT NOT NULL DEFAULT '[]',
    entry_count INTEGER NOT NULL DEFAULT 0,
    model_used VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_weekly_reflection_user_week UNIQUE (user_id, week_start_date)
);

CREATE INDEX idx_weekly_reflections_user_week ON weekly_reflections(user_id, week_start_date DESC);
