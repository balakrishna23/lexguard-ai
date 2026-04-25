-- LexGuard Supabase Schema

-- 1. Profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    plan TEXT DEFAULT 'free',
    analyses_used INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

-- 2. Analyses table
CREATE TABLE IF NOT EXISTS public.analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    file_name TEXT,
    file_url TEXT,
    contract_text TEXT NOT NULL,
    role TEXT CHECK (role IN ('customer', 'vendor')),
    overall_score INT NOT NULL,
    verdict TEXT NOT NULL,
    description TEXT NOT NULL,
    category_scores JSONB NOT NULL, -- { liability, indemnification, dataPrivacy, termination }
    clauses JSONB NOT NULL,          -- array of ClauseResult
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for analyses
ALTER TABLE public.analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own analyses" 
ON public.analyses FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own analyses" 
ON public.analyses FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own analyses" 
ON public.analyses FOR UPDATE 
USING (auth.uid() = user_id);

-- 3. Clause results (optional denormalized table)
CREATE TABLE IF NOT EXISTS public.clause_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    analysis_id UUID REFERENCES public.analyses(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    risk_level TEXT CHECK (risk_level IN ('High', 'Medium', 'Low')),
    original_text TEXT NOT NULL,
    reasoning TEXT NOT NULL,
    suggested_redline TEXT NOT NULL,
    page_number INT,
    position_y FLOAT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for clause_results
ALTER TABLE public.clause_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view clause results of their analyses" 
ON public.clause_results FOR SELECT 
USING (
    EXISTS (
        SELECT 1 FROM public.analyses 
        WHERE analyses.id = clause_results.analysis_id 
        AND analyses.user_id = auth.uid()
    )
);

-- Function to handle new user profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
-- CREATE TRIGGER on_auth_user_created
-- AFTER INSERT ON auth.users
-- FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
