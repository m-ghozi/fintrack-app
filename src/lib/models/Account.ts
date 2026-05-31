import mongoose, { Schema, model, Document, Model } from 'mongoose'

export type AccountType = 'cash' | 'bank' | 'ewallet' | 'credit' | 'investment' | 'loan'

export interface IAccount extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  name: string
  type: AccountType
  balance: number
  initialBalance: number
  color: string
  icon: string           // nama ikon Tabler Icons, e.g. "wallet", "building-bank"
  currency: string
  bankName?: string      // khusus tipe 'bank'
  accountNumber?: string // 4 digit terakhir
  creditLimit?: number   // khusus tipe 'credit'
  isActive: boolean
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

const AccountSchema = new Schema<IAccount>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Nama akun wajib diisi'],
      trim: true,
      maxlength: [50, 'Nama akun maksimal 50 karakter'],
    },
    type: {
      type: String,
      enum: ['cash', 'bank', 'ewallet', 'credit', 'investment', 'loan'],
      required: [true, 'Tipe akun wajib diisi'],
    },
    balance: {
      type: Number,
      default: 0,
    },
    initialBalance: {
      type: Number,
      default: 0,
    },
    color: {
      type: String,
      default: '#3B82F6',
      match: [/^#[0-9A-Fa-f]{6}$/, 'Format warna tidak valid'],
    },
    icon: {
      type: String,
      default: 'wallet',
    },
    currency: {
      type: String,
      default: 'IDR',
    },
    bankName: {
      type: String,
      trim: true,
      default: null,
    },
    accountNumber: {
      type: String,
      trim: true,
      default: null,
    },
    creditLimit: {
      type: Number,
      default: null,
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

// Index untuk query dashboard
AccountSchema.index({ userId: 1, isActive: 1 })
AccountSchema.index({ userId: 1, sortOrder: 1 })

export const Account: Model<IAccount> =
  mongoose.models.Account ?? model<IAccount>('Account', AccountSchema)