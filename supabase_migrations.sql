-- Family Task Tracker - Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Create lists table
CREATE TABLE IF NOT EXISTS lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  color TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  assignee TEXT NOT NULL CHECK (assignee IN ('husband', 'wife')),
  list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  is_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tasks_list_id ON tasks(list_id);
CREATE INDEX IF NOT EXISTS idx_tasks_assignee ON tasks(assignee);
CREATE INDEX IF NOT EXISTS idx_tasks_is_completed ON tasks(is_completed);

-- Insert default lists
INSERT INTO lists (title, color) VALUES
  ('Напоминания', 'bg-blue-500'),
  ('Покупки', 'bg-orange-500'),
  ('Дом', 'bg-green-500')
ON CONFLICT DO NOTHING;

-- Insert sample tasks (using the first list for demo)
INSERT INTO tasks (title, assignee, list_id, is_completed)
SELECT 
  'Купить продукты на ужин',
  'husband',
  (SELECT id FROM lists WHERE title = 'Покупки' LIMIT 1),
  false
WHERE NOT EXISTS (SELECT 1 FROM tasks LIMIT 1);

INSERT INTO tasks (title, assignee, list_id, is_completed)
SELECT 
  'Записаться к стоматологу',
  'wife',
  (SELECT id FROM lists WHERE title = 'Напоминания' LIMIT 1),
  false
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Записаться к стоматологу');

INSERT INTO tasks (title, assignee, list_id, is_completed)
SELECT 
  'Поменять лампочку в коридоре',
  'husband',
  (SELECT id FROM lists WHERE title = 'Дом' LIMIT 1),
  true
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Поменять лампочку в коридоре');

INSERT INTO tasks (title, assignee, list_id, is_completed)
SELECT 
  'Заказать подарок маме',
  'wife',
  (SELECT id FROM lists WHERE title = 'Покупки' LIMIT 1),
  false
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Заказать подарок маме');

-- Enable Row Level Security (RLS)
ALTER TABLE lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (adjust based on your auth requirements)
CREATE POLICY "Allow all operations on lists" ON lists FOR ALL USING (true);
CREATE POLICY "Allow all operations on tasks" ON tasks FOR ALL USING (true);

-- If you want to restrict by authenticated users later, use:
-- CREATE POLICY "Authenticated users can manage lists" ON lists FOR ALL USING (auth.uid() IS NOT NULL);
-- CREATE POLICY "Authenticated users can manage tasks" ON tasks FOR ALL USING (auth.uid() IS NOT NULL);
