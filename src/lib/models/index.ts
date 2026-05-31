/**
 * Barrel export untuk semua Mongoose models.
 * Import dari sini agar tidak perlu tulis path lengkap di setiap file.
 *
 * Contoh penggunaan:
 *   import { User, Account, Transaction } from '@/lib/models'
 */

export { User } from './User'
export type { IUser } from './User'

export { Account } from './Account'
export type { IAccount, AccountType } from './Account'

export { Category, DEFAULT_CATEGORIES } from './Category'
export type { ICategory, CategoryType } from './Category'

export { Transaction } from './Transaction'
export type { ITransaction, TransactionType } from './Transaction'

export { Budget } from './Budget'
export type { IBudget, BudgetPeriod } from './Budget'

export { RecurringTransaction } from './RecurringTransaction'
export type { IRecurringTransaction, RecurringFrequency } from './RecurringTransaction'

export { SavingGoal } from './SavingGoal'
export type { ISavingGoal } from './SavingGoal'