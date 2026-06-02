'use server';

import fs from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';

export interface Ticket {
    id: string;
    title: string;
    description: string;
    status: 'Aberto' | 'Em Andamento' | 'Fechado';
}

const filePath = path.join(process.cwd(), 'data', 'tickets.json');

export async function getTickets(): Promise<Ticket[]> {
    await new Promise((resolve) => setTimeout(resolve, 2000)); 

    try {
        const fileData = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(fileData) as Ticket[];
    } catch (error) {
        return [];
    }
}

export async function createTicketAction(formData: FormData) {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    if(!title || !description) {
        throw new Error('Campos obrigatórios ausentes');
    }
    
    const tickets = await getTickets();

    const newTicket: Ticket = {
        id: Date.now().toString(),
        title,
        description,
        status: 'Aberto'
    };

    tickets.push(newTicket);
    await fs.writeFile(filePath, JSON.stringify(tickets, null, 2), 'utf-8');

    revalidatePath('/tickets');
}