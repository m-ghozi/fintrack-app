'use client'

import { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Plus,
  Download,
  Calendar,
  Target,
  ShoppingBag,
  Landmark,
  Coffee,
  Wifi,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// Mock Data untuk Grafik Cashflow Bulanan
const chartData = [
  { name: 'Jan', pemasukan: 7500000, pengeluaran: 4200000 },
  { name: 'Feb', pemasukan: 8000000, pengeluaran: 4800000 },
  { name: 'Mar', pemasukan: 7800000, pengeluaran: 5100000 },
  { name: 'Apr', pemasukan: 9200000, pengeluaran: 4600000 },
  { name: 'Mei', pemasukan: 10500000, pengeluaran: 6200000 },
  { name: 'Jun', pemasukan: 9800000, pengeluaran: 5800000 },
]

// Mock Data untuk Transaksi Terakhir
const recentTransactions = [
  {
    id: '1',
    description: 'Gaji Bulanan',
    category: 'Pekerjaan',
    amount: 10500000,
    type: 'income',
    date: '28 Mei 2026',
    icon: Landmark,
    color: 'bg-emerald-500/10 text-emerald-500',
  },
  {
    id: '2',
    description: 'Belanja Bulanan Supermarket',
    category: 'Kebutuhan',
    amount: 1250000,
    type: 'expense',
    date: '27 Mei 2026',
    icon: ShoppingBag,
    color: 'bg-blue-500/10 text-blue-500',
  },
  {
    id: '3',
    description: 'Kopi Cantik Sore',
    category: 'Hiburan',
    amount: 65000,
    type: 'expense',
    date: '26 Mei 2026',
    icon: Coffee,
    color: 'bg-amber-500/10 text-amber-500',
  },
  {
    id: '4',
    description: 'Tagihan Internet Rumah',
    category: 'Tagihan',
    amount: 350000,
    type: 'expense',
    date: '25 Mei 2026',
    icon: Wifi,
    color: 'bg-indigo-500/10 text-indigo-500',
  },
]

// Mock Data untuk Target Tabungan
const savingGoals = [
  {
    id: '1',
    title: 'Dana Darurat',
    target: 20000000,
    current: 12000000,
    deadline: 'Des 2026',
  },
  {
    id: '2',
    title: 'Liburan Akhir Tahun',
    target: 10000000,
    current: 4500000,
    deadline: 'Nov 2026',
  },
]

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('6_months')

  // Format ke Rupiah
  const formatIDR = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value)
  }

  // Hitung persentase progress
  const getProgressPercentage = (current: number, target: number) => {
    return Math.min(Math.round((current / target) * 100), 100)
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Halo, Selamat Datang! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Berikut ringkasan kondisi keuangan pribadi kamu bulan ini.
          </p>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" size="sm" className="flex-1 md:flex-none">
            <Download className="mr-2 h-4 w-4" />
            Laporan
          </Button>
          <Button size="sm" className="flex-1 md:flex-none">
            <Plus className="mr-2 h-4 w-4" />
            Transaksi
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Saldo */}
        <Card className="relative overflow-hidden group hover:shadow-md transition-all duration-300 border-primary/20 bg-gradient-to-br from-background to-primary/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Saldo
            </CardTitle>
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Wallet className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">
              {formatIDR(18535000)}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span className="text-emerald-500 font-medium inline-flex items-center">
                <TrendingUp className="h-3 w-3 mr-0.5" /> +12.4%
              </span>{' '}
              dari bulan lalu
            </p>
          </CardContent>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-primary/30" />
        </Card>

        {/* Pemasukan */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pemasukan Bulan Ini
            </CardTitle>
            <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
              <TrendingUp className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">
              {formatIDR(10500000)}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span className="text-emerald-500 font-medium inline-flex items-center">
                <TrendingUp className="h-3 w-3 mr-0.5" /> +8.2%
              </span>{' '}
              vs rata-rata
            </p>
          </CardContent>
        </Card>

        {/* Pengeluaran */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pengeluaran Bulan Ini
            </CardTitle>
            <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
              <TrendingDown className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight">
              {formatIDR(6465000)}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <span className="text-emerald-500 font-medium inline-flex items-center">
                <TrendingDown className="h-3 w-3 mr-0.5" /> -4.1%
              </span>{' '}
              lebih hemat
            </p>
          </CardContent>
        </Card>

        {/* Sisa Budget */}
        <Card className="hover:shadow-md transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Budget Terpakai
            </CardTitle>
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
              <Target className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between items-baseline">
              <span className="text-2xl font-bold tracking-tight">61%</span>
              <span className="text-xs text-muted-foreground">
                {formatIDR(3700000)} / {formatIDR(6000000)}
              </span>
            </div>
            <Progress value={61} className="h-2 bg-muted" />
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Charts & Recent List */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Cashflow Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row justify-between items-center pb-4">
            <div>
              <CardTitle className="text-lg">Analisis Arus Kas</CardTitle>
              <CardDescription>
                Pemasukan vs Pengeluaran 6 bulan terakhir
              </CardDescription>
            </div>
            <div className="flex items-center gap-1 bg-muted p-1 rounded-lg text-xs font-medium">
              <button
                className={`px-2.5 py-1 rounded-md transition-all ${
                  timeRange === '6_months'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setTimeRange('6_months')}
              >
                6 Bulan
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorPemasukan" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-emerald-500, #10b981)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--color-emerald-500, #10b981)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPengeluaran" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-destructive, #ef4444)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--color-destructive, #ef4444)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-muted/30" />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    className="text-xs fill-muted-foreground font-medium"
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    className="text-xs fill-muted-foreground font-medium"
                    tickFormatter={(v) => `${v / 1000000}jt`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--popover, #ffffff)',
                      borderColor: 'var(--border, #e2e8f0)',
                      borderRadius: 'var(--radius, 8px)',
                      color: 'var(--popover-foreground, #0f172a)',
                      fontSize: '12px',
                      fontWeight: 500,
                    }}
                    formatter={(value: any) => [formatIDR(value), undefined]}
                  />
                  <Area
                    type="monotone"
                    dataKey="pemasukan"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPemasukan)"
                    name="Pemasukan"
                  />
                  <Area
                    type="monotone"
                    dataKey="pengeluaran"
                    stroke="#ef4444"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPengeluaran)"
                    name="Pengeluaran"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Savings Goals */}
        <Card className="flex flex-col">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Target Tabungan</CardTitle>
                <CardDescription>
                  Tabungan aktif kamu saat ini
                </CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                <Target className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 flex-1 flex flex-col justify-center">
            {savingGoals.map((goal) => {
              const progress = getProgressPercentage(goal.current, goal.target)
              return (
                <div key={goal.id} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-sm leading-none">{goal.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> Target: {goal.deadline}
                      </p>
                    </div>
                    <Badge variant={progress >= 50 ? 'default' : 'secondary'} className="text-xs font-semibold">
                      {progress}%
                    </Badge>
                  </div>
                  <Progress value={progress} className="h-2 bg-muted" />
                  <div className="flex justify-between text-xs font-medium mt-1">
                    <span className="text-foreground">{formatIDR(goal.current)}</span>
                    <span className="text-muted-foreground">dari {formatIDR(goal.target)}</span>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      {/* Ledger list of recent transactions */}
      <Card>
        <CardHeader className="flex flex-row justify-between items-center pb-4">
          <div>
            <CardTitle className="text-lg">Transaksi Terakhir</CardTitle>
            <CardDescription>
              Aktivitas keluar masuk uang terbaru
            </CardDescription>
          </div>
          <Button variant="outline" size="sm">
            Lihat Semua
            <ChevronRight className="ml-1.5 h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((tx) => {
              const Icon = tx.icon
              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-border hover:bg-muted/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${tx.color} flex items-center justify-center shrink-0`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm leading-snug">{tx.description}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">{tx.date}</span>
                        <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0.5 leading-none">
                          {tx.category}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="text-right flex items-center gap-3">
                    <div className="flex flex-col items-end">
                      <span
                        className={`text-sm font-bold tracking-tight flex items-center ${
                          tx.type === 'income' ? 'text-emerald-500' : 'text-foreground'
                        }`}
                      >
                        {tx.type === 'income' ? (
                          <ArrowUpRight className="h-4 w-4 mr-0.5 shrink-0" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 mr-0.5 shrink-0" />
                        )}
                        {tx.type === 'income' ? '+' : '-'} {formatIDR(tx.amount)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}