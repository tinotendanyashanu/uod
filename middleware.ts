import { withAuth } from 'next-auth/middleware';

function adminEmails() {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export default withAuth({
  callbacks: {
    authorized: ({ req, token }) => {
      if (!token) {
        return false;
      }

      const pathname = req.nextUrl.pathname;
      if (pathname.startsWith('/admin')) {
        const admins = adminEmails();
        if (!admins.length) {
          return false;
        }
        return !!token.email && admins.includes(token.email.toLowerCase());
      }

      return true;
    },
  },
});

export const config = {
  matcher: ['/client-portal/:path*', '/admin/:path*'],
};
