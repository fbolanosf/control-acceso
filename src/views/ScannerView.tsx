import { useState } from 'react';
import QRScanner from '../components/Scanner';
import SessionSelector from '../components/SessionSelector';
import { saveScan } from '../utils/storage';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function ScannerView() {
    const [selectedSession, setSelectedSession] = useState('');
    const [isScanning, setIsScanning] = useState(false);

    // Feedback visual efímero
    const [scanStatus, setScanStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [statusMsg, setStatusMsg] = useState('');

    // Reproducir sonido beep (opcional/simple)
    const playBeep = (type: 'success' | 'error') => {
        try {
            const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.value = type === 'success' ? 800 : 300;
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.1);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.1);
        } catch (e) { /* ignore silence */ }
    };

    const handleScan = (decodedText: string) => {
        if (!selectedSession) return;

        // El onSelect del dropdown ya se encarga de guardar el string 'selectedSession',
        // pero storage necesita el nombre también. Lo buscamos rápido:
        const sessionName = document.querySelector(`option[value="${selectedSession}"]`)?.textContent || selectedSession;

        const result = saveScan({
            qrData: decodedText.trim(),
            sessionId: selectedSession,
            sessionName: sessionName
        });

        if (result.success) {
            setScanStatus('success');
            setStatusMsg(`Registrado: ${decodedText.substring(0, 20)}${decodedText.length > 20 ? '...' : ''}`);
            playBeep('success');
        } else {
            setScanStatus('error');
            setStatusMsg(result.message); // ej. "Ya escaneado hace unos segundos"
            playBeep('error');
        }

        // Limpiar mensaje tras 2s
        setTimeout(() => {
            setScanStatus('idle');
        }, 2500);
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-50 w-full max-w-md mx-auto relative pt-4 pb-20">

            {/* Sección Configuración Lector */}
            <SessionSelector
                selectedId={selectedSession}
                onSelect={(id) => setSelectedSession(id)}
            />

            <div className="px-4 mt-2 mb-6 text-center">
                {!selectedSession ? (
                    <div className="bg-amber-100 text-amber-800 p-4 rounded-xl text-sm font-medium border border-amber-200">
                        👈 Selecciona arriba la puerta/sesión en la que estás para poder encender la cámara.
                    </div>
                ) : (
                    <button
                        onClick={() => setIsScanning(!isScanning)}
                        className={`w-full py-4 rounded-xl font-bold text-white shadow-md transition-all active:scale-95 ${isScanning
                            ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/30'
                            : 'bg-brand-600 hover:bg-brand-700 shadow-brand-600/30'
                            }`}
                    >
                        {isScanning ? 'Pausar Cámara ⏸' : 'Encender Lector QR 📷'}
                    </button>
                )}
            </div>

            {/* Lector Integrado y Feedback Overlay */}
            <div className="px-4 relative flex-1 flex flex-col items-center">
                <QRScanner onScan={handleScan} isActive={isScanning} />

                {/* Notificación Flotante Estilo iOS */}
                {scanStatus !== 'idle' && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 animate-in fade-in zoom-in duration-200">
                        <div className="bg-slate-900/90 backdrop-blur-sm text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex flex-col items-center gap-3 text-center min-w-[200px]">
                            {scanStatus === 'success' ? (
                                <CheckCircle2 className="w-16 h-16 text-emerald-400" />
                            ) : (
                                <XCircle className="w-16 h-16 text-rose-500" />
                            )}
                            <div className="font-bold text-base leading-tight">
                                {statusMsg}
                            </div>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}
