import { Code, LayoutDashboard } from 'lucide-react';

const Tutorial = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
        <header>
        <h1 className="hero-text">Tutorial de Implementación</h1>
        <p className="subtitle">Aprendiendo a auditar y mantener software profesionalmente.</p>
        </header>
        
        <section className="card">
        <div className="flex items-center gap-3 mb-4 text-purple-600">
        <Code size={24} />
        <h2 className="text-2xl font-bold">1. ¿Cómo funciona la Auditoría de Código?</h2>
        </div>
        <p className="text-slate-600 mb-4 leading-relaxed">
        La auditoría estática de código consiste en analizar el código fuente sin ejecutarlo. Se buscan patrones que violen las "reglas de negocio" o "estándares de la industria".
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li className="glass p-4 rounded-lg italic text-slate-700">
        "El auditor no es un enemigo, es el primer filtro de calidad antes de producción."
        </li>
        <li className="glass p-4 rounded-lg border border-purple-200">
        <strong className="text-purple-700">Regla de Oro:</strong> Automatiza lo que puedas, revisa manualmente lo lógico.
        </li>
        </ul>
        </section>
        
        <section className="card">
        <div className="flex items-center gap-3 mb-4 text-emerald-600">
        <LayoutDashboard size={24} />
        <h2 className="text-2xl font-bold">2. El Ciclo de Vida del Mantenimiento</h2>
        </div>
        <p className="text-slate-600 mb-6">
        Para gestionar el mantenimiento eficazmente, cada solicitud debe ser categorizada y priorizada. No es lo mismo un error que impide cobrar (Correctivo Crítico) que una mejora estética (Perfectivo Baja).
        </p>
        <div className="flex flex-wrap gap-2">
        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">Correctivo</span>
        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">Adaptativo</span>
        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">Perfectivo</span>
        <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-semibold">Preventivo</span>
        </div>
        </section>
        </div>
    );
};

export default Tutorial;
