import { useState, useEffect } from 'react';
import { getSettings } from '../utils/storage';
import type { Session } from '../types';

interface Props {
    selectedId: string;
    onSelect: (id: string) => void;
}

export default function SessionSelector({ selectedId, onSelect }: Props) {
    const [sessions, setSessions] = useState<Session[]>([]);

    useEffect(() => {
        setSessions(getSettings().sessions);
    }, []);

    return (
        <div className="w-full px-4 mb-4">
            <label htmlFor="session" className="block text-sm font-semibold text-slate-600 mb-1">
                📍 ¿En qué Sesión estás en la Puerta?
            </label>
            <div className="relative">
                <select
                    id="session"
                    value={selectedId}
                    onChange={(e) => onSelect(e.target.value)}
                    className="appearance-none w-full bg-white border border-slate-300 text-slate-700 font-semibold py-3 px-4 pr-8 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                >
                    <option value="" disabled>-- Selecciona una sesión --</option>
                    {sessions.map((session) => (
                        <option key={session.id} value={session.id}>
                            {session.name}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
