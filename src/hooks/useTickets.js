import { useState, useEffect } from 'react';
import { db } from '../firebase';
import {
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    query,
    orderBy
} from 'firebase/firestore';

export const useTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const q = query(collection(db, 'tickets'), orderBy('date', 'desc'));
                const querySnapshot = await getDocs(q);
                const ticketsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setTickets(ticketsData);
            } catch (error) {
                console.error('Error fetching tickets:', error);
            } finally {
                setLoading(false);
            }
        };
        
        fetchTickets();
    }, []);
    
    const addTicket = async (newTicket) => {
        if (!newTicket.title.trim()) return false;
        
        try {
            const ticketData = {
                ...newTicket,
                status: 'Abierto',
                date: new Date().toISOString(),
                createdAt: new Date()
            };
            
            const docRef = await addDoc(collection(db, 'tickets'), ticketData);
            const newTicketWithId = { id: docRef.id, ...ticketData };
            setTickets([newTicketWithId, ...tickets]);
            return true;
        } catch (error) {
            console.error('Error adding ticket:', error);
            return false;
        }
    };
    
    const deleteTicket = async (id) => {
        try {
            await deleteDoc(doc(db, 'tickets', id));
            setTickets(tickets.filter(t => t.id !== id));
            return true;
        } catch (error) {
            console.error('Error deleting ticket:', error);
            return false;
        }
    };
    
    const toggleStatus = async (id) => {
        try {
            const ticket = tickets.find(t => t.id === id);
            const newStatus = ticket.status === 'Abierto' ? 'Resuelto' : 'Abierto';
            
            await updateDoc(doc(db, 'tickets', id), {
                status: newStatus
            });
            
            setTickets(tickets.map(t => 
                t.id === id ? { ...t, status: newStatus } : t
            ));
            return true;
        } catch (error) {
            console.error('Error updating ticket:', error);
            return false;
        }
    };
    
    return {
        tickets,
        loading,
        addTicket,
        deleteTicket,
        toggleStatus
    };
};
