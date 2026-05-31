import mongoose, { Schema, model, Document, Model } from 'mongoose'

export type CategoryType = 'income' | 'expense' | 'both'

export interface ICategory extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId | null  // null = kategori default (seed)
  name: string
  type: CategoryType
  icon: string      // nama ikon Tabler Icons
  color: string
  isDefault: boolean
  isActive: boolean
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

const CategorySchema = new Schema<ICategory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Nama kategori wajib diisi'],
      trim: true,
      maxlength: [40, 'Nama kategori maksimal 40 karakter'],
    },
    type: {
      type: String,
      enum: ['income', 'expense', 'both'],
      required: true,
    },
    icon: {
      type: String,
      default: 'tag',
    },
    color: {
      type: String,
      default: '#6366F1',
      match: [/^#[0-9A-Fa-f]{6}$/, 'Format warna tidak valid'],
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

CategorySchema.index({ userId: 1, type: 1, isActive: 1 })

// ─── Data default yang bisa di-seed ───────────────────────────────────────────
export const DEFAULT_CATEGORIES = [
  // Pengeluaran
  { name: 'Makan & Minum', type: 'expense', icon: 'tools-kitchen-2', color: '#F97316', isDefault: true, sortOrder: 1 },
  { name: 'Transportasi', type: 'expense', icon: 'bus', color: '#3B82F6', isDefault: true, sortOrder: 2 },
  { name: 'Belanja', type: 'expense', icon: 'shopping-bag', color: '#EC4899', isDefault: true, sortOrder: 3 },
  { name: 'Tagihan & Utilitas', type: 'expense', icon: 'bolt', color: '#EAB308', isDefault: true, sortOrder: 4 },
  { name: 'Kesehatan', type: 'expense', icon: 'heart-rate-monitor', color: '#EF4444', isDefault: true, sortOrder: 5 },
  { name: 'Hiburan', type: 'expense', icon: 'device-gamepad-2', color: '#8B5CF6', isDefault: true, sortOrder: 6 },
  { name: 'Pendidikan', type: 'expense', icon: 'school', color: '#06B6D4', isDefault: true, sortOrder: 7 },
  { name: 'Investasi', type: 'expense', icon: 'trending-up', color: '#10B981', isDefault: true, sortOrder: 8 },
  { name: 'Cicilan', type: 'expense', icon: 'credit-card', color: '#F43F5E', isDefault: true, sortOrder: 9 },
  { name: 'Lainnya', type: 'expense', icon: 'dots-circle-horizontal', color: '#9CA3AF', isDefault: true, sortOrder: 10 },
  // Pemasukan
  { name: 'Gaji', type: 'income', icon: 'building-skyscraper', color: '#10B981', isDefault: true, sortOrder: 1 },
  { name: 'Freelance', type: 'income', icon: 'laptop', color: '#3B82F6', isDefault: true, sortOrder: 2 },
  { name: 'Bisnis', type: 'income', icon: 'briefcase', color: '#F97316', isDefault: true, sortOrder: 3 },
  { name: 'Investasi', type: 'income', icon: 'trending-up', color: '#8B5CF6', isDefault: true, sortOrder: 4 },
  { name: 'Hadiah', type: 'income', icon: 'gift', color: '#EC4899', isDefault: true, sortOrder: 5 },
  { name: 'Lainnya', type: 'income', icon: 'plus-circle', color: '#9CA3AF', isDefault: true, sortOrder: 6 },
]

export const Category: Model<ICategory> =
  mongoose.models.Category ?? model<ICategory>('Category', CategorySchema)