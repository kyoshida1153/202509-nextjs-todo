export default function formatDate(created_at: string): string {
  return new Date(created_at).toLocaleString();
}
