import { useEffect } from 'react';
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode';

interface Props {
    onScan: (decodedText: string) => void;
    isActive: boolean;
}

export default function QRScanner({ onScan, isActive }: Props) {
    useEffect(() => {
        let scanner: Html5QrcodeScanner | null = null;

        if (isActive) {
            scanner = new Html5QrcodeScanner(
                "qr-reader",
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0,
                    supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
                    rememberLastUsedCamera: true
                },
                false // verbosity
            );

            // We only care about success, failure is standard when there is no QR in frame
            scanner.render(onScan, () => { });
        }

        return () => {
            if (scanner && isActive) {
                scanner.clear().catch(e => console.error(e));
            }
        };
    }, [isActive, onScan]);

    return (
        <div className="w-full flex flex-col items-center">
            {isActive ? (
                <div className="w-full bg-white rounded-2xl overflow-hidden shadow-sm border-2 border-slate-200 p-2">
                    {/* Dejamos a la librería renderizar sus textos libremente */}
                    <div id="qr-reader" className="w-full scanner-container" />
                </div>
            ) : (
                <div className="w-full h-64 bg-slate-200 rounded-2xl flex items-center justify-center flex-col text-slate-400 border border-slate-300">
                    <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path></svg>
                    <span className="font-semibold text-sm">Cámara En Pausa</span>
                    <span className="text-xs mt-1">Gastarás menos batería</span>
                </div>
            )}
        </div>
    );
}
