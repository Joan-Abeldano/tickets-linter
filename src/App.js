import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Tutorial from './components/Tutorial';
import CodeAuditTool from './components/CodeAuditTool';
import Dashboard from './components/Dashboard';

const App = () => {
  const [activeTab, setActiveTab] = useState('tutorial');
  
  return (
    <div className="min-h-screen text-slate-900 font-sans">
    <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
    
    <main className="main-content">
    {activeTab === 'tutorial' && <Tutorial />}
    {activeTab === 'auditoria' && <CodeAuditTool />}
    {activeTab === 'dashboard' && <Dashboard />}
    </main>
    
    <footer className="md:ml-64 p-6 text-center text-slate-400 text-sm">
    Unidad 5: Mantenimiento - Ingeniería de Sistemas &copy; {new Date().getFullYear()}
    </footer>
    </div>
  );
};

export default App;