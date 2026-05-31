import mongoose, { Schema, model, Document, Model } from 'mongoose'

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  password: string
  avatar?: string
  currency: string
  timezone: string
  locale: string
  monthStartDay: number        // 1-28, hari pertama bulan keuangan
  createdAt: Date
  updatedAt: Date
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Nama wajib diisi'],
      trim: true,
      maxlength: [60, 'Nama maksimal 60 karakter'],
    },
    email: {
      type: String,
      required: [true, 'Email wajib diisi'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Format email tidak valid'],
    },
    password: {
      type: String,
      required: [true, 'Password wajib diisi'],
      minlength: [6, 'Password minimal 6 karakter'],
      select: false,           // tidak ikut di-return query biasa
    },
    avatar: {
      type: String,
      default: null,
    },
    currency: {
      type: String,
      default: 'IDR',
    },
    timezone: {
      type: String,
      default: 'Asia/Jakarta',
    },
    locale: {
      type: String,
      default: 'id-ID',
    },
    monthStartDay: {
      type: Number,
      default: 1,
      min: 1,
      max: 28,
    },
  },
  {
    timestamps: true,
  }
)

// Hilangkan password dari output JSON
UserSchema.set('toJSON', {
  transform(_doc, ret) {
    delete (ret as { password?: string }).password
    return ret
  },
})

export const User: Model<IUser> =
  mongoose.models.User ?? model<IUser>('User', UserSchema)