import 'server-only';
import { createClient } from '@/lib/supabase/server';

/** Only list emails that already have a login: Supabase lets a new account claim any unused one. */
function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminListConfigured(): boolean {
  return adminEmails().length > 0;
}

export function isListedAdmin(email: string | undefined): boolean {
  return Boolean(email) && adminEmails().includes(email!.toLowerCase());
}

/** Without ADMIN_EMAILS, this keeps the original sign-in check. */
export function canEditSite(email: string | undefined): boolean {
  return isAdminListConfigured() ? isListedAdmin(email) : Boolean(email);
}

export async function getSignedInEmail(): Promise<string | undefined> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.email;
}
