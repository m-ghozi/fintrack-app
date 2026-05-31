import mongoose, { Schema, model, Document, Model } from 'mongoose'
import type { TransactionType } from './Transaction'

export type RecurringFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly'

export interface IRecurringTransaction extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  accountId: mongoose.Types.ObjectId
  categoryId: mongoose.Types.ObjectId
  type: TransactionType
  amount: number
  note?: string
  frequency: RecurringFrequency
  dayOfMonth?: number    // 1–28, untuk frequency 'monthly'
  dayOfWeek?: number     // 0–6 (0=Minggu), untuk frequency 'weekly'
  startDate: Date
  endDate?: Date         // null = tidak ada batas akhir
  nextRunDate: Date      // kapan transaksi berikutnya dibuat
  lastRunDate?: Date
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const RecurringTransactionSchema = new Schema<IRecurringTransaction>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    accountId: {
      type: Schema.Types.ObjectId,
      ref: 'Account',
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    type: {
      type: String,
      enum: ['income', 'expense', 'transfer'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    note: {
      type: String,
      trim: true,
      maxlength: 200,
      default: null,
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'yearly'],
      required: true,
    },
    dayOfMonth: {
      type: Number,
      min: 1,
      max: 28,
      default: null,
    },
    dayOfWeek: {
      type: Number,
      min: 0,
      max: 6,
      default: null,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      default: null,
    },
    nextRunDate: {
      type: Date,
      required: true,
    },
    lastRunDate: {
      type: Date,
      default: null,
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

// Index untuk cron job yang mengecek transaksi yang perlu dijalankan hari ini
RecurringTransactionSchema.index({ nextRunDate: 1, isActive: 1 })
RecurringTransactionSchema.index({ userId: 1, isActive: 1 })

export const RecurringTransaction: Model<IRecurringTransaction> =
  mongoose.models.RecurringTransaction ??
  model<IRecurringTransaction>('RecurringTransaction', RecurringTransactionSchema)