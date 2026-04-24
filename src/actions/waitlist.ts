"use server";

import { neon } from '@neondatabase/serverless';

export async function addToWaitlist(formData: FormData) {
  const email = formData.get('email') as string;

  if (!email || !email.includes('@')) {
    return { error: 'Invalid email address' };
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return { error: 'Database configuration missing' };
  }

  const sql = neon(databaseUrl);

  try {
    // Using tagged template literal as required by neon client
    await sql`INSERT INTO waitlist (email) VALUES (${email})`;
    return { success: true };
  } catch (error: any) {
    console.error('Waitlist error:', error);
    
    // Fallback for missing table - in a real app you'd run migrations
    if (error.message.includes('does not exist')) {
      try {
        await sql`CREATE TABLE IF NOT EXISTS waitlist (id SERIAL PRIMARY KEY, email TEXT UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;
        await sql`INSERT INTO waitlist (email) VALUES (${email})`;
        return { success: true };
      } catch (innerError) {
        return { error: 'Database setup in progress. Please try again in a moment.' };
      }
    }
    
    if (error.code === '23505') { // Unique violation in Postgres
      return { success: true, message: 'You are already on the list!' };
    }
    
    return { error: 'Failed to join waitlist. Please try again.' };
  }
}
