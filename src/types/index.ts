export interface ScanRecord {
    id: string;          // UUID o timestamp único
    qrData: string;      // El contenido crudo del QR (ej. "Juan Perez, juan@email.com")
    sessionId: string;   // ID de la sesión donde se escaneó
    sessionName: string; // Nombre legible de la sesión
    timestamp: number;   // Epoch time del escaneo
    dateStr: string;     // Fecha legible (ej. "2024-04-10 10:30:00")
}

export interface Session {
    id: string;
    name: string;
}

export interface SettingsConfig {
    sessions: Session[];
    staffKeywords: string[]; // Ej: ['STAFF', 'ORGANIZADOR', 'VIP']
    googleSheetUrl?: string; // Endpoint secreto de Google Apps Script para sincronización en la Nube
}

// Sesiones por defecto iniciales (si el usuario no ha configurado nada)
export const DEFAULT_SESSIONS: Session[] = [
    { id: 'gen-1', name: 'Sesión General 1 (Apertura)' },
    { id: 't1-s1', name: 'Taller 1 - Repetición 1' },
];
