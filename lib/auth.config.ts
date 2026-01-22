import type { NextAuthConfig } from 'next-auth';

// Edge-compatible auth configuration (no bcrypt imports)
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    authorized: async ({ auth, request }) => {
      const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
      const isLoginPage = request.nextUrl.pathname === '/admin/login';
      
      if (isAdminRoute && !isLoginPage) {
        return !!auth;
      }
      
      return true;
    },
  },
  providers: [], // Providers are added in auth.ts (Node.js only)
};
