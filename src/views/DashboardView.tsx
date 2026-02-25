import { useState, useEffect } from 'react';
import { getScans, exportToCSV, clearAllScans } from '../utils/storage';
import type { ScanRecord } from '../types';
import { Download, Trash2, DatabaseZap, Users, Clock } from 'lucide-react';

export default function DashboardView() {
    const [scans, setScans] = useState<ScanRecord[]>([]);

    useEffect(() => {
        // Cargar datos del dispositivo local al montar View
        setScans(getScans());
    }, []);

    const handleClear = () => {
        if (window.confirm('⚠️ ALERTA ⚠️\n\nEstás a punto de BORRAR todos los registros de este teléfono. Asegúrate de haber presionado "Exportar CSV" primero.\n\n¿Estás absolutamente seguro?')) {
            clearAllScans();
            setScans([]);
        }
    };

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header Dashboard */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                            <DatabaseZap className="w-7 h-7 text-indigo-500" />
                            Memoria Local (Offline DB)
                        </h1>
                        <p className="text-slate-500 font-medium mt-1">
                            Estos datos residen únicamente en la memoria de este navegador web.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={exportToCSV}
                            disabled={scans.length === 0}
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-bold flex items-center gap-2 shadow-sm disabled:opacity-50 transition-colors"
                        >
                            <Download className="w-5 h-5" />
                            Descargar CSV (Excel)
                        </button>
                        <button
                            onClick={handleClear}
                            disabled={scans.length === 0}
                            className="px-4 py-2 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-rose-600 rounded-lg font-bold flex items-center gap-2 shadow-sm disabled:opacity-50 transition-colors"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Resumen Numerico Super Rápido */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
                        <div className="text-sm font-semibold text-slate-500 flex items-center gap-1.5 mb-1"><Users className="w-4 h-4" /> Asistencias Escaneadas</div>
                        <div className="text-3xl font-black text-slate-900">{scans.length}</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-16 h-16 bg-slate-50 rounded-full"></div>
                        <div className="text-sm font-semibold text-slate-500 flex items-center gap-1.5 mb-1"><Clock className="w-4 h-4" /> Último Escaneo</div>
                        <div className="text-sm font-bold text-slate-700 truncate relative z-10">
                            {scans.length > 0 ? scans[scans.length - 1].dateStr : 'Sin Actividad'}
                        </div>
                    </div>
                    {/* Pronto se inyectará "Asistentes Únicos" procesando el texto del QR */}
                </div>

                {/* Tabla Raw Data */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="font-bold text-slate-800">Historial Crudo de Escaneos</h3>
                    </div>
                    <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10 shadow-sm font-semibold">
                                <tr>
                                    <th className="px-6 py-3">#</th>
                                    <th className="px-6 py-3">Timestamp Local</th>
                                    <th className="px-6 py-3">Sesión Destino</th>
                                    <th className="px-6 py-3 w-full">Payload (Datos del Gafete)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {scans.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-slate-400 font-medium">
                                            La base de datos local está vacía.<br />Ve a "Escanear" para agregar registros.
                                        </td>
                                    </tr>
                                ) : (
                                    // Mostrar los más recientes arriba
                                    [...scans].reverse().map((scan, i) => (
                                        <tr key={scan.id} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="px-6 py-3 text-slate-400 font-mono text-xs">{scans.length - i}</td>
                                            <td className="px-6 py-3 font-medium text-slate-700">{scan.dateStr}</td>
                                            <td className="px-6 py-3">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                    {scan.sessionName}
                                                </span>
                                            </td>
                                            <td className="px-6 py-3 text-slate-600 font-mono text-xs truncate max-w-[300px]">
                                                {scan.qrData}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}
