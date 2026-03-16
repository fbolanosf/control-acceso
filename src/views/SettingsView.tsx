import { useState, useEffect } from 'react';
import { getSettings, saveSettings } from '../utils/storage';
import type { SettingsConfig, Session } from '../types';
import { Settings2, Plus, Trash2, UserCheck, CalendarDays, Cloud, Save } from 'lucide-react';

export default function SettingsView() {
    const [settings, setLocalSettings] = useState<SettingsConfig>({ sessions: [], staffKeywords: [] });
    const [newSessionName, setNewSessionName] = useState('');
    const [newKeyword, setNewKeyword] = useState('');
    const [cloudUrl, setCloudUrl] = useState('');

    useEffect(() => {
        const currentSettings = getSettings();
        setLocalSettings(currentSettings);
        if (currentSettings.googleSheetUrl) {
            setCloudUrl(currentSettings.googleSheetUrl);
        }
    }, []);

    const addSession = () => {
        if (!newSessionName.trim()) return;
        const newSession: Session = {
            id: `s-${Date.now()}`,
            name: newSessionName.trim()
        };
        const updated = { ...settings, sessions: [...settings.sessions, newSession] };
        setLocalSettings(updated);
        saveSettings(updated);
        setNewSessionName('');
    };

    const removeSession = (id: string) => {
        const updated = { ...settings, sessions: settings.sessions.filter(s => s.id !== id) };
        setLocalSettings(updated);
        saveSettings(updated);
    };

    const addKeyword = () => {
        if (!newKeyword.trim()) return;
        const updated = { ...settings, staffKeywords: [...settings.staffKeywords, newKeyword.trim().toUpperCase()] };
        setLocalSettings(updated);
        saveSettings(updated);
        setNewKeyword('');
    };

    const removeKeyword = (keyword: string) => {
        const updated = { ...settings, staffKeywords: settings.staffKeywords.filter(k => k !== keyword) };
        setLocalSettings(updated);
        saveSettings(updated);
    };

    const saveCloudUrl = () => {
        const updated = { ...settings, googleSheetUrl: cloudUrl.trim() };
        setLocalSettings(updated);
        saveSettings(updated);
        alert('URL de Sincronización en la Nube guardada exitosamente.');
    };

    return (
        <div className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
            <div className="max-w-3xl mx-auto space-y-8">

                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                        <Settings2 className="w-7 h-7 text-brand-600" />
                        Configuración del Evento
                    </h1>
                    <p className="text-slate-500 font-medium mt-1">
                        Personaliza los nombres de las sesiones y las reglas de marcado de Staff para este dispositivo.
                    </p>
                </div>

                {/* DB SYNC EN LA NUBE */}
                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-sky-50">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <Cloud className="w-5 h-5 text-sky-500" />
                            Sincronización en la Nube (Google Sheets)
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">Si pegas aquí la URL de tu Google Apps Script, todos los escaneos se enviarán mágicamente a tu base de datos en tiempo real.</p>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input
                                type="url"
                                value={cloudUrl}
                                onChange={(e) => setCloudUrl(e.target.value)}
                                placeholder="https://script.google.com/macros/s/.../exec"
                                className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-sky-500 outline-none text-sm"
                            />
                            <button
                                onClick={saveCloudUrl}
                                className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                            >
                                <Save className="w-4 h-4" />
                                Guardar URL
                            </button>
                        </div>
                        {settings.googleSheetUrl && (
                            <div className="mt-3 text-sm text-emerald-600 font-medium flex items-center gap-1 bg-emerald-50 px-3 py-2 rounded-md border border-emerald-100">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Sincronización en la nube Activada.
                            </div>
                        )}
                    </div>
                </section>

                {/* ADMIN DE SESIONES */}
                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-indigo-500" />
                            Catálogo de Puertas (Sesiones o Talleres)
                        </h3>
                    </div>
                    <div className="p-6">
                        <div className="flex gap-2 mb-6">
                            <input
                                type="text"
                                value={newSessionName}
                                onChange={(e) => setNewSessionName(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && addSession()}
                                placeholder="Ej. Taller de Ventas B2B (Día 1)"
                                className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-brand-500 outline-none"
                            />
                            <button
                                onClick={addSession}
                                className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-1 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                                Agregar
                            </button>
                        </div>

                        <ul className="divide-y divide-slate-100">
                            {settings.sessions.length === 0 && (
                                <li className="py-4 text-center text-slate-400 font-medium">No hay sesiones configuradas.</li>
                            )}
                            {settings.sessions.map(session => (
                                <li key={session.id} className="py-3 flex justify-between items-center group">
                                    <span className="font-medium text-slate-700">{session.name}</span>
                                    <button
                                        onClick={() => removeSession(session.id)}
                                        className="text-slate-300 hover:text-rose-500 transition-colors p-2"
                                        title="Eliminar sesión"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* ADMIN DE STAFF */}
                <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <UserCheck className="w-5 h-5 text-indigo-500" />
                            Identificadores VIP / Staff
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">Si el texto crudo del código QR incluye cualquiera de estas palabras (sin importar mayúsculas), se marcará como "Staff Válido".</p>
                    </div>
                    <div className="p-6">
                        <div className="flex gap-2 mb-6">
                            <input
                                type="text"
                                value={newKeyword}
                                onChange={(e) => setNewKeyword(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                                placeholder="Ej. ORGANIZADOR"
                                className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none uppercase"
                            />
                            <button
                                onClick={addKeyword}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-1 transition-colors"
                            >
                                <Plus className="w-5 h-5" />
                                Añadir Clave
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {settings.staffKeywords.length === 0 && (
                                <span className="text-sm text-slate-400 font-medium w-full text-center py-4">No hay palabras clave registradas. Todos pasarán como asistentes regulares.</span>
                            )}
                            {settings.staffKeywords.map(keyword => (
                                <div key={keyword} className="bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
                                    {keyword}
                                    <button
                                        onClick={() => removeKeyword(keyword)}
                                        className="text-indigo-400 hover:text-rose-500 transition-colors"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}
