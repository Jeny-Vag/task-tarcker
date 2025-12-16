import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { lists, tasks } from '../../shared/schema';

const dbUrl = process.env.SUPABASE_DB_URL || process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error('Database URL not found');
}

const client = postgres(dbUrl);
const db = drizzle(client);

async function seed() {
  console.log('🌱 Starting database seeding...');

  // Check if lists already exist
  const existingLists = await db.select().from(lists);
  
  if (existingLists.length > 0) {
    console.log('📋 Lists already exist, skipping seed...');
    await client.end();
    return;
  }

  // Create default lists
  const insertedLists = await db.insert(lists).values([
    { title: 'Напоминания', color: 'bg-blue-500' },
    { title: 'Покупки', color: 'bg-orange-500' },
    { title: 'Дом', color: 'bg-green-500' },
  ]).returning();

  console.log('✅ Created lists:', insertedLists.map(l => l.title).join(', '));

  // Create sample tasks
  const insertedTasks = await db.insert(tasks).values([
    {
      title: 'Купить продукты на ужин',
      assignee: 'husband',
      listId: insertedLists[1].id, // Покупки
      isCompleted: false,
    },
    {
      title: 'Записаться к стоматологу',
      assignee: 'wife',
      listId: insertedLists[0].id, // Напоминания
      isCompleted: false,
    },
    {
      title: 'Поменять лампочку в коридоре',
      assignee: 'husband',
      listId: insertedLists[2].id, // Дом
      isCompleted: true,
    },
    {
      title: 'Заказать подарок маме',
      assignee: 'wife',
      listId: insertedLists[1].id, // Покупки
      isCompleted: false,
    },
  ]).returning();

  console.log('✅ Created tasks:', insertedTasks.map(t => t.title).join(', '));
  console.log('✨ Seeding completed successfully!');

  await client.end();
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
