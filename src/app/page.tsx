import { getTickets } from "../lib/actions";
import TicketForm from "../components/TicketForm";

export default async function HomePage() {
  const tickets = await getTickets();

  const getStatusClasses = (status: string) => {
    switch (status) {
      case "Aberto":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Em andamento":
        return "bg-amber-50 text-amber-700 border-amber-100";
      default:
        return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  return (
    <main className="max-w-6xl mx-auto p-6 md:p-12 min-h-screen">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-meta-dark tracking-tight lowercase">
          painel de chamados
        </h1>
        <p className="text-sm font-medium text-meta-dark/60 mt-1 lowercase">
          gerenciamento de tickets internos de ti
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-meta-dark/80 mb-2 lowercase">
            chamados ativos ({tickets.length})
          </h2>

          {tickets.length === 0 ? (
            <div className="p-12 border border-dashed border-slate-200 rounded-2xl text-center text-meta-dark/50 lowercase">
              nenhum chamado em aberto no momento. Tudo limpo!
            </div>
          ) : (
            tickets.map((ticket) => (
              <article
                key={ticket.id}
                className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="font-bold text-base text-meta-dark lowercase leading-tight">
                    {ticket.title}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusClasses(
                      ticket.status,
                    )} lowercase`}
                  >
                    {ticket.status}
                  </span>
                </div>
                <p className="text-meta-dark/70 text-sm whitespace-pre-wrap leading-relaxed">
                  {ticket.description}
                </p>
                <div className="text-[10px] text-meta-dark/40 mt-5 font-mono">
                  #ID_{ticket.id}
                </div>
              </article>
            ))
          )}
        </div>

        <aside className="sticky top-6">
          <TicketForm />
        </aside>
      </div>
    </main>
  );
}
