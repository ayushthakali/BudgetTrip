import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

async function connectDB() {
  const db = await open({
    filename: './database.sqlite', 
    driver: sqlite3.Database,
  });
   console.log('Database connected successfully');
  return db;
}

export default connectDB;
