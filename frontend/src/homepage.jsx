import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-6">
            {/* Efeito de brilho no fundo (Opcional, estilo moderno) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px] opacity-50"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-[120px] opacity-50"></div>
            </div>

            <div className="relative z-10 text-center space-y-8 max-w-2xl">
                {/* Badge de Destaque */}
                <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full">
                    Sua loja de tecnologia
                </span>

                <h1 className="text-5xl md:text-6xl font-extrabold text-neutral-900 tracking-tight">
                    Bem-vindo à <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">TechStore</span>
                </h1>

                <p className="text-lg text-neutral-600 leading-relaxed">
                    Explore nossa vitrine de produtos ou gerencie sua conta.
                    Soluções inteligentes para quem ama tecnologia.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    {/* Botão Área do Cliente */}
                    <Link
                        to="/cliente"
                        className="group relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-95"
                    >
                        Área do Cliente
                        <svg className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>

                    {/* Botão Painel Admin */}
                    <Link
                        to="/admin"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-bold text-neutral-700 transition-all duration-200 bg-white border-2 border-neutral-200 rounded-xl hover:bg-neutral-50 hover:border-neutral-300 active:scale-95"
                    >
                        Painel Admin
                    </Link>
                </div>

                {/* Rodapé Simples */}
                <div className="pt-12 text-sm text-neutral-400">
                    © 2026 TechStore Project • Desenvolvido com React & Tailwind
                </div>
            </div>
        </div>
    );
};

export default HomePage;