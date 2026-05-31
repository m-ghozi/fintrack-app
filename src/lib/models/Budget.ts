import mongoose, { Schema, model, Document, Model } from 'mongoose'

export type BudgetPeriod = 'monthly' | 'weekly' | 'yearly'

export interface IBudget extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  categoryId: mongoose.Types.ObjectId
  amount: number            // batas maksimal pengeluaran
  period: BudgetPeriod
  month: number             // 1–12, untuk period 'monthly'
  year: number
  alertAt: number           // persen threshold notifikasi, default 80
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const BudgetSchema = new Schema<IBudget>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Kategori budget wajib diisi'],
    },
    amount: {
      type: Number,
      required: [true, 'Nominal budget wajib diisi'],
      min: [1000, 'Budget minimal Rp 1.000'],
    },
    period: {
      type: String,
      enum: ['monthly', 'weekly', 'yearly'],
      default: 'monthly',
    },
    month: {
      type: Number,
      min: 1,
      max: 12,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    alertAt: {
      type: Number,
      default: 80,       // alert saat pengeluaran mencapai 80%
      min: 1,
      max: 100,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

BudgetSchema.index({ userId: 1, year: 1, month: 1 })
BudgetSchema.index({ userId: 1, categoryId: 1, year: 1, month: 1 }, { unique: true })

export const Budget: Model<IBudget> =
  mongoose.models.Budget ?? model<IBudget>('Budget', BudgetSchema)