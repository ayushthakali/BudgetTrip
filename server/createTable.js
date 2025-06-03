import connectDB from "./db.js";

async function createTable(){
    const db = await connectDB();

    await db.exec(`
        CREATE TABLE IF NOT EXISTS destination(
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          location TEXT ,
          mapLink TEXT,
          contactNo INTEGER,
          packageCost INTEGER
        )
    `);
     
    console.log('Table "destination" is created or already exists!');
    process.exit(0);
}

createTable();