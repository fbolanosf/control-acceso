import { Link } from 'react-router-dom';
import { QrCode, MonitorDown, SendToBack, KeySquare } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function LandingView() {
    // El QR apuntará SIEMPRE a la ruta pública de GitHub Pages para que cualquier celular en cualquier red pueda abrir la app
    const qrUrl = 'https://fbolanosf.github.io/control-acceso/';
    return (
        <div className="flex-1 flex flex-col bg-slate-50 overflow-y-auto">

            {/* Hero Section */}
            <section className="bg-sky-50 text-slate-900 pt-12 pb-16 px-6 relative overflow-hidden flex-1 flex flex-col justify-center">
                {/* Abstract Background pattern */}
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0f172a 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

                <div className="max-w-4xl mx-auto relative z-10 text-center w-full">
                    {/* Logo centrado, tamaño corporativo moderado y proporcionado */}
                    <div className="flex justify-center mb-4">
                        <img
                            src="/logo.png"
                            alt="OKUNE Consulting"
                            className="w-40 md:w-48 object-contain drop-shadow-md"
                            onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                    </div>

                    <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2 text-[#0f2441]">
                        OKUNE Consulting
                    </h1>
                    <h2 className="text-lg md:text-xl font-bold tracking-tight mb-8 text-[#1d4b7c]">
                        Control de Acceso Inteligente
                    </h2>
                    <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">
                        Aplicación rápida para registrar asistencia a Sesiones Generales y Talleres escaneando gafetes directo desde la cámara de tu celular.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/scanner" className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-brand-600/30 transition-all flex items-center justify-center gap-2 group">
                            <QrCode className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            Abrir Escáner QR
                        </Link>
                        <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-bold text-lg shadow-sm transition-all flex items-center justify-center gap-2">
                            <MonitorDown className="w-6 h-6 text-slate-400" />
                            Ver Estadísticas
                        </Link>
                    </div>
                </div>
            </section>

            {/* Instrucciones Section */}
            <section className="pb-16 px-6 bg-slate-50 border-t border-slate-200 pt-16">
                <div className="max-w-5xl mx-auto">
                    {/* Guía de Bolsillo en colores pastel (Ej. Indigo claro/Sky claro) que contrasta agradablemente */}
                    <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-8 md:p-10 text-center shadow-lg">
                        <h3 className="text-2xl font-bold text-slate-800 mb-8">Guía de Bolsillo para el Staff</h3>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white border border-slate-100 p-8 rounded-2xl flex flex-col items-center shadow-sm">
                                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl font-bold mb-5 shadow-inner">1</div>
                                <h4 className="font-bold text-slate-800 text-lg mb-4">Conecta tu Celular</h4>
                                <div className="bg-white p-3 rounded-2xl mb-5 shadow-md border border-slate-100">
                                    {/* QR apuntando a Producción */}
                                    <QRCodeSVG value={qrUrl} size={110} level="M" includeMargin={false} />
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">Escanea este QR con tu celular para abrir la app y selecciona <strong>"Agregar a Inicio"</strong> en las opciones de tu navegador.</p>
                            </div>

                            <div className="bg-white border border-slate-100 p-8 rounded-2xl flex flex-col items-center shadow-sm">
                                <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center text-xl font-bold mb-5 shadow-inner">2</div>
                                <h4 className="font-bold text-slate-800 text-lg mb-4">Escanea Accesos</h4>
                                <div className="bg-sky-50 p-5 rounded-3xl mb-5 text-sky-500 border border-sky-100 shadow-inner">
                                    <KeySquare className="w-10 h-10" />
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">Abre "Escáner", elige tu Puerta y lee los gafetes. La app guarda todo internamente sin necesitar conexión a internet en ese momento.</p>
                            </div>

                            <div className="bg-white border border-slate-100 p-8 rounded-2xl flex flex-col items-center shadow-sm">
                                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xl font-bold mb-5 shadow-inner">3</div>
                                <h4 className="font-bold text-slate-800 text-lg mb-4">Sincroniza y Envía</h4>
                                <div className="bg-emerald-50 p-5 rounded-3xl mb-5 text-emerald-500 border border-emerald-100 shadow-inner">
                                    <SendToBack className="w-10 h-10" />
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">Al final del evento, ve a la pestaña <strong>"Dashboard"</strong> y selecciona <strong>Descargar CSV al Repositorio Central</strong>.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer con Créditos */}
            <footer className="w-full bg-slate-100 py-8 border-t border-slate-200 text-center relative z-10">
                <p className="text-slate-500 text-sm font-medium">
                    Propiedad <span className="text-brand-600 font-bold tracking-wide">OKUNE Consulting</span> &copy; {new Date().getFullYear()}
                </p>
                <p className="text-slate-400 text-xs mt-2 uppercase tracking-widest font-semibold">
                    Desarrollado por Francisco Bolaños
                </p>
            </footer>
        </div>
    );
}
