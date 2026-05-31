import mongoose from 'mongoose'
import dns from 'dns'

// Atasi error querySrv ECONNREFUSED karena bug DNS ISP lokal (IndiHome/Telkomsel)
try {
  dns.setServers(['1.1.1.1', '8.8.8.8'])
} catch (e) {
  console.warn('Gagal memuat konfigurasi DNS fallback:', e)
}

const MONGODB_URI = process.env.MONGODB_URI

if (!MONGODB_URI) {
  throw new Error(
    'MONGODB_URI tidak ditemukan. Pastikan sudah ada di file .env.local'
  )
}

/**
 * Cache koneksi di global object agar tidak membuat koneksi baru
 * setiap kali serverless function dipanggil (Next.js hot reload / Vercel).
 */
declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: {
    conn: typeof mongoose | null
    promise: Promise<typeof mongoose> | null
  }
}

const cached = global._mongooseCache ?? { conn: null, promise: null }
global._mongooseCache = cached

export async function connectDB(): Promise<typeof mongoose> {
  // Kembalikan koneksi yang sudah ada
  if (cached.conn) {
    return cached.conn
  }

  // Buat promise koneksi baru kalau belum ada
  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,      // Jangan buffer command saat belum connect
      maxPoolSize: 10,            // Maksimal 10 koneksi paralel
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    }

    cached.promise = mongoose
      .connect(MONGODB_URI!, opts)
      .then((mongooseInstance) => {
        console.log('✅ MongoDB terhubung')
        return mongooseInstance
      })
      .catch((err) => {
        // Reset promise agar bisa dicoba lagi berikutnya
        cached.promise = null
        console.error('❌ MongoDB gagal terhubung:', err)
        throw err
      })
  }

  cached.conn = await cached.promise
  return cached.conn
}

/**
 * Helper untuk mengecek status koneksi.
 * 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
 */
export function getConnectionState(): number {
  return mongoose.connection.readyState
}

/**
 * Tutup koneksi — berguna untuk testing.
 */
export async function disconnectDB(): Promise<void> {
  if (cached.conn) {
    await mongoose.disconnect()
    cached.conn = null
    cached.promise = null
  }
}