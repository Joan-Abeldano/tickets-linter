import { AlertCircle, Settings, CheckCircle2, PlusCircle, Trash2 } from 'lucide-react';
import { useTickets } from '../hooks/useTickets';
import { useState } from 'react';

const Dashboard = () => {
    const { tickets, loading, addTicket, deleteTicket, toggleStatus } = useTickets();
    const [newTicket, setNewTicket] = useState({ title: '', type: 'Correctivo', priority: 'Media' });
    
    const handleAddTicket = async () => {
        const success = await addTicket(newTicket);
        if (success) {
            setNewTicket({ title: '', type: 'Correctivo', priority: 'Media' });
        } else {
            alert('Error al crear el ticket. Por favor, intenta de nuevo.');
        }
    };
    
    const handleDeleteTicket = async (id) => {
        const success = await deleteTicket(id);
        if (!success) {
            alert('Error al eliminar el ticket. Por favor, intenta de nuevo.');
        }
    };
    
    const handleToggleStatus = async (id) => {
        const success = await toggleStatus(id);
        if (!success) {
            alert('Error al actualizar el ticket. Por favor, intenta de nuevo.');
        }
    };
    
    return (
        <div className="max-w-6xl mx-auto space-y-6 animate-fade-in-up">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900">Gestión de Mantenimiento</h2>
                    <p className="text-slate-500">Control de deuda técnica y evolutivos.</p>
                </div>
                <div className="flex gap-4 text-center">
                    <div className="glass px-4 py-2 rounded-xl">
                        <p className="text-xs font-bold text-slate-400 uppercase">Total</p>
                        <p className="text-xl font-bold text-slate-900">{tickets.length}</p>
                    </div>
                    <div className="glass px-4 py-2 rounded-xl">
                        <p className="text-xs font-bold text-slate-400 uppercase">Abiertos</p>
                        <p className="text-xl font-bold text-purple-600">{tickets.filter(t=>t.status==='Abierto').length}</p>
                    </div>
                </div>
            </div>
            
            {/* Nuevo Ticket */}
            <div className="card grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-slate-600">Descripción del Cambio / Error</label>
            <input 
            type="text"
            placeholder="Ej: Error 404 al loguearse..."
            className="input-field"
            value={newTicket.title}
            onChange={(e) => setNewTicket({...newTicket, title: e.target.value})}
            />
            </div>
            <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Tipo</label>
            <select 
            className="input-field"
            value={newTicket.type}
            onChange={(e) => setNewTicket({...newTicket, type: e.target.value})}
            >
            <option>Correctivo</option>
            <option>Adaptativo</option>
            <option>Perfectivo</option>
            <option>Preventivo</option>
            </select>
            </div>
            <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Prioridad</label>
            <select 
            className="input-field"
            value={newTicket.priority}
            onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
            >
            <option>Baja</option>
            <option>Media</option>
            <option>Alta</option>
            <option>Urgente</option>
            </select>
            </div>
            <button 
            onClick={handleAddTicket}
            className="btn-primary h-[50px] flex items-center justify-center gap-2"
            >
            <PlusCircle size={20} /> Crear Ticket
            </button>
            </div>
            
            {/* Lista de Tickets */}
            <div className="grid grid-cols-1 gap-4">
            {loading ? (
                <div className="text-center py-20">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <p className="mt-4 text-slate-500">Cargando tickets...</p>
                </div>
            ) : tickets.length === 0 ? (
                <div className="glass border-2 border-dashed border-slate-200 rounded-2xl py-20 text-center text-slate-400">
                El backlog está vacío. ¡Buen trabajo!
                </div>
            ) : (
                tickets.map(ticket => (
                    <div key={ticket.id} className={`group card flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${ticket.status === 'Resuelto' ? 'opacity-60 grayscale' : ''}`}>
                    <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                        ticket.type === 'Correctivo' ? 'bg-red-50 text-red-600' :
                        ticket.type === 'Adaptativo' ? 'bg-purple-50 text-purple-600' :
                        ticket.type === 'Perfectivo' ? 'bg-purple-50 text-purple-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                    {ticket.type === 'Correctivo' ? <AlertCircle size={24} /> : <Settings size={24} />}
                    </div>
                    <div>
                    <h4 className={`font-bold text-lg ${ticket.status === 'Resuelto' ? 'line-through text-slate-400' : 'text-slate-900'}`}>{ticket.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span className="font-medium">{ticket.type}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>{new Date(ticket.date).toLocaleDateString()}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="font-medium">{ticket.priority}</span>
                    </div>
                    </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                    <button 
                    onClick={() => handleToggleStatus(ticket.id)}
                    className={`px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2 ${ticket.status === 'Abierto' ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                    >
                    <CheckCircle2 size={18} />
                    {ticket.status === 'Abierto' ? 'Resolver' : 'Reabrir'}
                    </button>
                    <button 
                    onClick={() => handleDeleteTicket(ticket.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                    <Trash2 size={18} />
                    </button>
                    </div>
                    </div>
                ))
            )}
            </div>
        </div>
    );
};

export default Dashboard;
