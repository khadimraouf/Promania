export interface Attachment {
  id: string
  taskId: string
  name: string
  mimeType: string
  size: number
  dataUrl: string
  uploadedBy: string
  uploadedAt: string
}