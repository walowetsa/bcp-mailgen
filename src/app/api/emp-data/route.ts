import { NextResponse } from 'next/server';
import sql from 'mssql';

// SQL Server Configuration
const sqlConfig = {
  user: process.env.DB_USER || '',
  password: process.env.DB_PASSWORD || '',
  server: process.env.DB_SERVER || '',
  database: process.env.DB_NAME || '',
  options: {
    encrypt: true, // for azure
    trustServerCertificate: true, // change to false for production
  },
};

export async function GET() {
  try {
    // Connect to db
    await sql.connect(sqlConfig);

    // Execute query
    const result = await sql.query`select *
from InsightDW.hxm.vwBCPMAP`; 

    // Return data
    return NextResponse.json({ data: result.recordset }, { status: 200 });
  } catch (error) {
    console.error('SQL error', error);
    return NextResponse.json(
      { error: 'Failed to fetch data from database' },
      { status: 500 }
    );
  } finally {
    // Always close the connection
    // await sql.close();
  }
}