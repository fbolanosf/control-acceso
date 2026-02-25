import type { ScanRecord, SettingsConfig } from '../types';
import { DEFAULT_SESSIONS } from '../types';

const STORAGE_KEY = '@okune_acc_scans';
const SETTINGS_KEY = '@okune_acc_settings';

/**
 * MÉTODOS DE CONFIGURACIÓN
 */
export const getSettings = (): SettingsConfig => {
    try {
        const data = localStorage.getItem(SETTINGS_KEY);
        return data ? JSON.parse(data) : { sessions: DEFAULT_SESSIONS, staffKeywords: ['STAFF', 'ORGANIZADOR', 'SUPPORT'] };
    } catch (e) {
        return { sessions: DEFAULT_SESSIONS, staffKeywords: [] };
    }
};

export const saveSettings = (settings: SettingsConfig): void => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

/**
 * MÉTODOS DE ESCANEO
 */
export const getScans = (): ScanRecord[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error al leer de localStorage', e);
        return [];
    }
};

/**
 * Guardar un nuevo escaneo
 * Previene duplicados exactos (misma persona, misma sesión) dentro de un margen de 1 minuto
 */
export const saveScan = (scan: Omit<ScanRecord, 'id' | 'dateStr' | 'timestamp'>): { success: boolean, message: string, record?: ScanRecord } => {
    try {
        const scans = getScans();
        const now = Date.now();

        // Antiduplicidad: Evitar que re-escaneos accidentales del mismo gafete en la misma puerta llenen la base de datos
        const isDuplicate = scans.some(s =>
            s.qrData === scan.qrData &&
            s.sessionId === scan.sessionId &&
            (now - s.timestamp) < 60000 // 1 minuto de gracia (debounce de escaneo físico)
        );

        if (isDuplicate) {
            return { success: false, message: 'Gafete ya escaneado hace unos segundos.' };
        }

        const newRecord: ScanRecord = {
            ...scan,
            id: crypto.randomUUID ? crypto.randomUUID() : now.toString(),
            timestamp: now,
            dateStr: new Date(now).toLocaleString('es-ES')
        };

        // Identificación Mágica de Staff: Si el QR contiene alguna palabra clave del settings
        const currentSettings = getSettings();
        const isStaff = currentSettings.staffKeywords.some(keyword =>
            scan.qrData.toUpperCase().includes(keyword.toUpperCase())
        );

        scans.push(newRecord);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scans));

        return {
            success: true,
            message: isStaff ? '¡Staff Identificado Válido!' : '¡Registrado correctamente!',
            record: newRecord
        };
    } catch (e) {
        console.error('Error al guardar en localStorage', e);
        return { success: false, message: 'Error de almacenamiento en el dispositivo.' };
    }
};

/**
 * Borrar un escaneo específico (ej. por error)
 */
export const deleteScan = (id: string): void => {
    try {
        const scans = getScans().filter(s => s.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scans));
    } catch (e) {
        console.error('Error al borrar de localStorage', e);
    }
};

/**
 * Borrar toda la base de datos (Danger Zone)
 */
export const clearAllScans = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};

/**
 * Exportar a CSV
 */
export const exportToCSV = (): void => {
    const scans = getScans();
    if (scans.length === 0) {
        alert("No hay datos para exportar.");
        return;
    }

    // Crear cabeceras
    const headers = ['Fecha y Hora', 'Sesión', 'ID Sesión', 'Datos del QR'];

    // Procesar filas (escapar comillas y saltos de línea para CSV robusto)
    const rows = scans.map(s => {
        const safeData = s.qrData.replace(/"/g, '""').replace(/\n/g, ' ');
        return `"${s.dateStr}","${s.sessionName}","${s.sessionId}","${safeData}"`;
    });

    const csvContent = [headers.join(','), ...rows].join('\n');

    // Incluir BOM para que Excel lea UTF-8 correctamente (caracteres latinos)
    const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
    const blob = new Blob([bom, csvContent], { type: 'text/csv;charset=utf-8;' });

    // Descargar iterando el API nativa del navegador
    // const link = document.createElement('url');
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `Registro_Acceso_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};
