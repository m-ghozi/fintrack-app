/**
 * Seed kategori default untuk user baru.
 * Dipanggil saat user pertama kali register.
 *
 * Contoh penggunaan di API register:
 *   import { seedDefaultCategories } from '@/lib/models/seed'
 *   await seedDefaultCategories(user._id.toString())
 */

import mongoose from 'mongoose'
import { Category, DEFAULT_CATEGORIES } from './Category'

export async function seedDefaultCategories(userId: string) {
  const uid = new mongoose.Types.ObjectId(userId)

  // Cek apakah sudah ada kategori untuk user ini
  const existing = await Category.countDocuments({ userId: uid })
  if (existing > 0) return

  const docs = DEFAULT_CATEGORIES.map((cat) => ({
    ...cat,
    userId: uid,
    isDefault: true,
  }))

  await Category.insertMany(docs)
}

/**
 * Seed kategori global (userId = null).
 * Dijalankan sekali saat pertama kali setup database.
 * Jalankan dengan: npx ts-node -e "require('./src/lib/models/seed').seedGlobalCategories()"
 */
export async function seedGlobalCategories() {
  const existing = await Category.countDocuments({ userId: null })
  if (existing > 0) {
    console.log('Kategori global sudah ada, skip.')
    return
  }

  const docs = DEFAULT_CATEGORIES.map((cat) => ({
    ...cat,
    userId: null,
    isDefault: true,
  }))

  await Category.insertMany(docs)
  console.log(`✓ ${docs.length} kategori global berhasil di-seed.`)
}