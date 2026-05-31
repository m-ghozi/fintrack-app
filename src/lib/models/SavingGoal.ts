import mongoose, { Schema, model, Document, Model } from 'mongoose'

export interface ISavingGoal extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  name: string
  targetAmount: number
  currentAmount: number
  deadline?: Date
  icon: string
  color: string
  note?: string
  isCompleted: boolean
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
}

const SavingGoalSchema = new Schema<ISavingGoal>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Nama target wajib diisi'],
      trim: true,
      maxlength: [60, 'Nama target maksimal 60 karakter'],
    },
    targetAmount: {
      type: Number,
      required: [true, 'Target nominal wajib diisi'],
      min: [1000, 'Target minimal Rp 1.000'],
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    deadline: {
      type: Date,
      default: null,
    },
    icon: {
      type: String,
      default: 'piggy-bank',
    },
    color: {
      type: String,
      default: '#10B981',
      match: [/^#[0-9A-Fa-f]{6}$/, 'Format warna tidak valid'],
    },
    note: {
      type: String,
      trim: true,
      maxlength: 200,
      default: null,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
)

// Virtual: persentase progress
SavingGoalSchema.virtual('progressPercent').get(function (this: ISavingGoal) {
  if (this.targetAmount === 0) return 0
  return Math.min(Math.round((this.currentAmount / this.targetAmount) * 100), 100)
})

SavingGoalSchema.set('toJSON', { virtuals: true })
SavingGoalSchema.set('toObject', { virtuals: true })

export const SavingGoal: Model<ISavingGoal> =
  mongoose.models.SavingGoal ?? model<ISavingGoal>('SavingGoal', SavingGoalSchema)