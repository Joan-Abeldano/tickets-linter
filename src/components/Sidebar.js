import { ShieldCheck, Settings, BookOpen, LayoutDashboard } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    return (
        <nav className="sidebar">
        <div className="flex items-center gap-2 mb-10 px-2">
        <Settings className="text-purple-600 w-8 h-8" />
        <span className="font-bold text-xl tracking-tight text-slate-900">Sistemas V</span>
        </div>
        
        <div className="space-y-2">
        <button 
        onClick={() => setActiveTab('tutorial')}
        className={`nav-btn ${activeTab === 'tutorial' ? 'active' : ''}`}
        >
        <BookOpen size={20} />
        <span className="font-medium">Tutorial Teórico</span>
        </button>
        <button 
        onClick={() => setActiveTab('auditoria')}
        className={`nav-btn ${activeTab === 'auditoria' ? 'active' : ''}`}
        >
        <ShieldCheck size={20} />
        <span className="font-medium">Herramienta Auditoría</span>
        </button>
        <button 
        onClick={() => setActiveTab('dashboard')}
        className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
        >
        <LayoutDashboard size={20} />
        <span className="font-medium">Gestión Mantenimiento</span>
        </button>
        </div>
        </nav>
    );
};

export default Sidebar;
