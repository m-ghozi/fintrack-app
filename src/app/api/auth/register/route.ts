import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { connectDB } from '@/lib/db/mongodb'
import { User } from '@/lib/models/User'
import { seedDefaultCategories } from '@/lib/models/Seed'

const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Nama minimal 2 karakter')
    .max(60, 'Nama maksimal 60 karakter')
    .trim(),
  email: z.string().email('Format email tidak valid').toLowerCase().trim(),
  password: z
    .string()
    .min(6, 'Password minimal 6 karakter')
    .max(72, 'Password terlalu panjang'),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // 1. Validasi input
    const parsed = registerSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      )
    }

    const { name, email, password } = parsed.data

    await connectDB()

    // 2. Cek email sudah terdaftar
    const existing = await User.findOne({ email }).lean()
    if (existing) {
      return NextResponse.json(
        { error: 'Email sudah terdaftar' },
        { status: 409 }
      )
    }

    // 3. Hash password (salt rounds = 12)
    const hashedPassword = await bcrypt.hash(password, 12)

    // 4. Buat user baru
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    // 5. Seed kategori default untuk user ini
    await seedDefaultCategories(user._id.toString())

    return NextResponse.json(
      {
        message: 'Registrasi berhasil',
        user: { id: user._id.toString(), name: user.name, email: user.email },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('[REGISTER ERROR]', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}