/** Format tanggal/waktu konsisten locale id-ID. */
const dateTimeFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'medium',
});

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return dateTimeFormatter.format(d);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return dateFormatter.format(d);
}

/** Persentase tampil sebagai “75%” atau “97,5%” (pemisah desimal id-ID). */
export function formatPercentage(value: number): string {
  return `${value.toLocaleString('id-ID')}%`;
}

