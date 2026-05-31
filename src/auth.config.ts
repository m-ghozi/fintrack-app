import type { NextAuthConfig } from 'next-auth'

export const authConfig = {
  providers: [], // Kosongkan di sini agar kompatibel dengan Edge Runtime
  callbacks: {
    // Simpan user.id ke dalam JWT token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },

    // Expose token.id ke session.user.id
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  pages: {
    signIn:  '/login',
    error:   '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge:   30 * 24 * 60 * 60,   // 30 hari
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60,     // 30 hari
  },
} satisfies NextAuthConfig
