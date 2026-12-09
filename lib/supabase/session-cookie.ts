export function hasSupabaseSessionCookie(names: Iterable<string>) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return false;
  const key = `sb-${new URL(url).hostname.split(".")[0]}-auth-token`;
  for (const name of names) {
    if (name === key || (name.startsWith(key + ".") && /^\d+$/.test(name.slice(key.length + 1)))) return true;
  }
  return false;
}
