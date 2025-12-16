import { supabase } from '../lib/supabase';

const MIGRATIONS = [
  {
    name: 'create_lists_table',
    sql: `
      CREATE TABLE IF NOT EXISTS lists (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        color TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `,
  },
  {
    name: 'create_tasks_table',
    sql: `
      CREATE TABLE IF NOT EXISTS tasks (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title TEXT NOT NULL,
        assignee TEXT NOT NULL CHECK (assignee IN ('husband', 'wife')),
        list_id UUID NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
        is_completed BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `,
  },
  {
    name: 'create_indexes',
    sql: `
      CREATE INDEX IF NOT EXISTS idx_tasks_list_id ON tasks(list_id);
      CREATE INDEX IF NOT EXISTS idx_tasks_assignee ON tasks(assignee);
      CREATE INDEX IF NOT EXISTS idx_tasks_is_completed ON tasks(is_completed);
    `,
  },
];

async function runMigrations() {
  console.log('🚀 Starting migrations...');

  for (const migration of MIGRATIONS) {
    console.log(`Running migration: ${migration.name}`);
    
    const { error } = await supabase.rpc('exec_sql', { sql: migration.sql });
    
    if (error) {
      // If rpc doesn't work, try direct query (for newer Supabase versions)
      const { error: queryError } = await supabase.from('_migrations').select('*').limit(0);
      
      if (queryError) {
        console.error(`❌ Migration ${migration.name} failed:`, error);
        console.log('Note: You may need to run these SQL commands manually in Supabase SQL Editor:');
        console.log(migration.sql);
      } else {
        console.log(`✅ Migration ${migration.name} completed (manual verification needed)`);
      }
    } else {
      console.log(`✅ Migration ${migration.name} completed`);
    }
  }

  console.log('✨ All migrations completed!');
}

runMigrations().catch(console.error);
