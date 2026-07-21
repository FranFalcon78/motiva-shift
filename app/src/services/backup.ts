import type { BackupDocument } from '@/domain/types'

export function downloadBackup(backup: BackupDocument): void {
  const content = JSON.stringify(backup, null, 2)
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const date = backup.exportedAt.slice(0, 10)

  link.href = url
  link.download = `motiva-shift-backup-${date}.json`
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export async function readJsonFile(file: File): Promise<unknown> {
  const text = await file.text()
  return JSON.parse(text) as unknown
}
