import { Ticket } from "@/types/ticket";

export async function getTickets(): Promise<Ticket[]> {

    return []; 
}

export async function addTicket(
  newTicketData: Omit<Ticket, "id" | "createdAt" | "status">,
): Promise<void> {

}
