import {Attachment} from "../domain/interfaces/attachment"

export const attachments: Attachment[] = [
    {
        id: 'a1', taskId: 't1',
        name: 'repo-structure.png', mimeType: 'image/png', size: 15360,
        dataUrl: 'data:image/png;base64,iVBORw0KGgo=', // fake placeholder
        uploadedBy: '2', uploadedAt: '2026-12-12T13:15:00.000Z',
    },
    {
        id: 'a2', taskId: 't2',
        name: 'mockup.png', mimeType: 'image/png', size: 20480,
        dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
        uploadedBy: '2', uploadedAt: '2026-12-12T14:30:00.000Z',
    },
    {
        id: 'a3', taskId: 't2',
        name: 'login-flow.pdf', mimeType: 'application/pdf', size: 102400,
        dataUrl: 'data:application/pdf;base64,JVBERi0xLjQ=',
        uploadedBy: '1', uploadedAt: '2026-12-12T14:45:00.000Z',
    },
    {
        id: 'a4', taskId: 't4',
        name: 'dashboard-layout.png', mimeType: 'image/png', size: 35840,
        dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
        uploadedBy: '2', uploadedAt: '2026-12-12T15:00:00.000Z',
    },
    {
        id: 'a5', taskId: 't7',
        name: 'er-diagram.png', mimeType: 'image/png', size: 51200,
        dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
        uploadedBy: '4', uploadedAt: '2026-12-12T14:50:00.000Z',
    },
    {
        id: 'a6', taskId: 't8',
        name: 'pipeline.yml', mimeType: 'text/yaml', size: 1024,
        dataUrl: 'data:text/yaml;base64,bmFtZTogQ0k=',
        uploadedBy: '1', uploadedAt: '2026-12-12T15:10:00.000Z',
    },
    {
        id: 'a7', taskId: 't10',
        name: 'audit-report.pdf', mimeType: 'application/pdf', size: 204800,
        dataUrl: 'data:application/pdf;base64,JVBERi0xLjQ=',
        uploadedBy: '1', uploadedAt: '2026-12-12T15:20:00.000Z',
    },
]