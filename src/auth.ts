import NextAuth, { type DefaultSession } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/db/mongodb'
import { User } from '@/lib/models/User'
import { authConfig } from './auth.config'

// ─── Extend tipe session agar ada field `id` ──────────────────────────────────
declare module 'next-auth' {
  interface Session {
    user: {
      id: string
    } & DefaultSession['user']
  }

  interface User {
    id: string
  }
}

// ─── Validasi input login dengan Zod ──────────────────────────────────────────
const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
})

// ─── Konfigurasi NextAuth ──────────────────────────────────────────────────────
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email'    },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        // 1. Validasi format input
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) {
          throw new Error('Email atau password tidak valid')
        }

        const { email, password } = parsed.data

        // 2. Cari user di database
        await connectDB()
        const user = await User.findOne({ email }).select('+password').lean()

        if (!user) {
          throw new Error('Email tidak terdaftar')
        }

        // 3. Cek password
        const isPasswordValid = await bcrypt.compare(password, user.password as string)
        if (!isPasswordValid) {
          throw new Error('Password salah')
        }

        // 4. Return data user (tanpa password)
        return {
          id:    user._id.toString(),
          name:  user.name,
          email: user.email,
        }
      },
    }),
  ],
  debug: process.env.NODE_ENV === 'development',
})