import dotenv from 'dotenv';
import { Pool } from 'pg';

// Carga variables de entorno desde el archivo .env
dotenv.config();

let connectionString = process.env.DATABASE_URL;

if (process.env.NODE_ENV === 'production') {
  if (!connectionString || !connectionString.trim()) {
    throw new Error('DATABASE_URL es obligatoria en producción');
  }

  let url;
  try {
    url = new URL(connectionString);
  } catch {
    throw new Error('DATABASE_URL no es una URL válida');
  }
  url.searchParams.set('sslmode', 'verify-full');
  connectionString = url.toString();
}

// Configuración del pool de PostgreSQL
const pool = new Pool(connectionString ? { connectionString } : {
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT || 5432),
  database: process.env.PG_DATABASE,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
});

// Función reutilizable para ejecutar consultas SQL
export async function query(text, params) {
  return pool.query(text, params);
}

// Exportar el pool por si necesitamos hacer transacciones o cerrar la conexión
export default pool;
