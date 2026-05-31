import mongoose, { Schema, model, Document, Model } from 'mongoose'

export type TransactionType = 'income' | 'expense' | 'transfer'

export interface ITransaction extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  accountId: mongoose.Types.ObjectId
  type: TransactionType
  amount: number
  categoryId: mongoose.Types.ObjectId
  note?: string
  date: Date
  receiptUrl?: string          // URL foto struk dari Cloudinary
  receiptPublicId?: string     // Cloudinary public_id untuk delete

  // Khusus transfer
  toAccountId?: mongoose.Types.ObjectId
  transferFee?: number

  // Transaksi berulang
  isRecurring: boolean
  recurringId?: mongoose.Types.ObjectId

  createdAt: Date
  updatedAt: Date
}

const TransactionSchema = new Schema<ITransaction>(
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
    type: {
      type: String,
      enum: ['income', 'expense', 'transfer'],
      required: [true, 'Tipe transaksi wajib diisi'],
    },
    amount: {
      type: Number,
      required: [true, 'Nominal wajib diisi'],
      min: [1, 'Nominal minimal Rp 1'],
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Kategori wajib diisi'],
    },
    note: {
      type: String,
      trim: true,
      maxlength: [200, 'Catatan maksimal 200 karakter'],
      default: null,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    receiptUrl: {
      type: String,
      default: null,
    },
    receiptPublicId: {
      type: String,
      default: null,
    },

    // Transfer
    toAccountId: {
      type: Schema.Types.ObjectId,
      ref: 'Account',
      default: null,
    },
    transferFee: {
      type: Number,
      default: 0,
    },

    // Recurring
    isRecurring: {
      type: Boolean,
      default: false,
    },
    recurringId: {
      type: Schema.Types.ObjectId,
      ref: 'RecurringTransaction',
      default: null,
    },
  },
  {
    timestamps: true,
  }
)

// ─── Indexes ──────────────────────────────────────────────────────────────────
TransactionSchema.index({ userId: 1, date: -1 })                     // list transaksi terbaru
TransactionSchema.index({ userId: 1, accountId: 1, date: -1 })       // list per akun
TransactionSchema.index({ userId: 1, categoryId: 1, date: -1 })      // laporan per kategori
TransactionSchema.index({ userId: 1, type: 1, date: -1 })            // filter income/expense
TransactionSchema.index({ userId: 1, date: -1, type: 1, amount: 1 }) // aggregasi dashboard

export const Transaction: Model<ITransaction> =
  mongoose.models.Transaction ?? model<ITransaction>('Transaction', TransactionSchema)