import { Request, Response, NextFunction } from 'express';
import { and, eq } from 'drizzle-orm';
import { authenticateSession } from '../db/auth.ts';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';
import { isSuperuserEmail } from '../lib/superuser.ts';

export interface AuthRequest extends Request {
  user?: { id: number; uid: string; email: string; name: string; role: string };
  sessionToken?: string;
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing session token' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Missing session token' });
    return;
  }

  try {
    const user = await authenticateSession(token);
    if (!user || !user.isActive) {
      res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
      return;
    }
    req.user = { id: user.id, uid: user.uid, email: user.email, name: user.name, role: user.role };
    req.sessionToken = token;
    next();
  } catch (error) {
    console.error('PostgreSQL session verification failed:', error);
    res.status(503).json({ error: 'Unable to verify session right now.' });
  }
};

export const requireAdmin = async (req: AuthRequest, res: Response, next: NextFunction) => {
  await requireAuth(req, res, async () => {
    try {
      const [user] = await db
        .select({ role: users.role, email: users.email })
        .from(users)
        .where(and(eq(users.uid, req.user!.uid), eq(users.id, req.user!.id)))
        .limit(1);
      if (user?.role !== 'admin' || !isSuperuserEmail(req.user?.email) || !isSuperuserEmail(user.email)) {
        res.status(403).json({ error: 'Superuser access required.' });
        return;
      }
      next();
    } catch {
      res.status(503).json({ error: 'Unable to verify administrator access.' });
    }
  });
};
