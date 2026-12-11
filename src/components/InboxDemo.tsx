"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Briefcase, Inbox, MessageSquareText, Search, Users, Workflow } from "lucide-react";
import { LogoMark } from "@/components/Logo";

// Tela do HeyChat de mentira, logo abaixo do título: uma conversa acontecendo, passo a passo, e recomeça.
// Quem pediu menos movimento no sistema vê a conversa já completa, parada.

type Line =
  | { kind: "in" | "out"; text: string; time: string }
  | { kind: "event"; text: string };

const SCRIPT: Line[] = [
  { kind: "in", text: "Oi! Vocês entregam em Campinas?", time: "09:41" },
  { kind: "event", text: "Júlia assumiu a conversa em Vendas" },
  { kind: "out", text: "Oi, Marina! Entregamos sim, em até 2 dias úteis.", time: "09:42" },
  { kind: "in", text: "Perfeito. E qual o pedido mínimo?", time: "09:42" },
  { kind: "out", text: "O pedido mínimo é R$ 300. Quer que eu monte um orçamento?", time: "09:43" },
];

// Em cada passo: quantas linhas aparecem e se há alguém digitando.
const STEPS = [
  { shown: 0, typing: false },
  { shown: 1, typing: false },
  { shown: 2, typing: false },
  { shown: 2, typing: true },
  { shown: 3, typing: false },
  { shown: 4, typing: false },
  { shown: 4, typing: true },
  { shown: 5, typing: false },
  { shown: 5, typing: false },
  { shown: 5, typing: false },
];

const OTHERS = [
  { name: "Pedro Alves", preview: "Segue o comprovante do boleto", sector: "Financeiro", time: "09:30", who: "Carlos" },
  { name: "Clínica Bem Estar", preview: "Obrigado pelo retorno!", sector: "Suporte", time: "09:12", who: "Ana" },
  { name: "Rafael Souza", preview: "Consigo trocar o tamanho?", sector: "Vendas", time: "08:57", who: "Júlia" },
  { name: "Loja Vila Nova", preview: "Áudio (0:24)", sector: "Suporte", time: "08:40", who: "Ana" },
];

const MENU = [
  { icon: Inbox, label: "Conversas", active: true },
  { icon: Users, label: "Contatos" },
  { icon: Briefcase, label: "Negócios" },
  { icon: Workflow, label: "Automações" },
  { icon: MessageSquareText, label: "Respostas prontas" },
];

const REDUCED = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => window.matchMedia(REDUCED).matches;
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function InboxDemo() {
  const [step, setStep] = useState(0);
  const still = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 1500);
    return () => clearInterval(id);
  }, [still]);

  const { shown, typing } = still ? { shown: SCRIPT.length, typing: false } : STEPS[step];
  const lines = SCRIPT.slice(0, shown);
  const last = lines.findLast((l) => l.kind !== "event");
  const assigned = shown >= 2;

  return (
    <div
      className="rounded-[28px] border border-line bg-soft p-2 sm:p-3"
      role="img"
      aria-label="Exemplo do HeyChat: a cliente Marina pergunta sobre entrega, Júlia, do setor de Vendas, assume a conversa e responde."
    >
      <div aria-hidden className="grid h-[30rem] grid-cols-1 overflow-hidden rounded-[20px] border border-line bg-paper text-left sm:grid-cols-[15rem_1fr] lg:grid-cols-[12.5rem_17rem_1fr] xl:grid-cols-[12.5rem_17rem_1fr_15rem]">
        {/* Menu do app */}
        <div className="hidden flex-col gap-1 border-r border-line p-3 lg:flex">
          <div className="mb-3 flex items-center gap-2 px-2 pt-1 text-black">
            <LogoMark className="h-6" />
            <span className="text-sm font-bold">Sua empresa</span>
          </div>
          {MENU.map(({ icon: Icon, label, active }) => (
            <span key={label} className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[0.8rem] ${active ? "bg-blue-soft font-semibold text-blue" : "text-muted"}`}>
              <Icon className="size-4" strokeWidth={2} />{label}
            </span>
          ))}
        </div>

        {/* Lista de conversas */}
        <div className="hidden flex-col border-r border-line sm:flex">
          <div className="p-3">
            <span className="flex items-center gap-2 rounded-xl bg-soft px-3 py-2 text-xs text-faint">
              <Search className="size-3.5" />Buscar conversa
            </span>
            <div className="mt-3 flex gap-1.5 text-[0.7rem] font-medium">
              <span className="rounded-full bg-ink px-2.5 py-1 text-white">Abertas</span>
              <span className="rounded-full bg-soft px-2.5 py-1 text-muted">Pendentes</span>
              <span className="rounded-full bg-soft px-2.5 py-1 text-muted">Resolvidas</span>
            </div>
          </div>
          <ul className="flex-1 overflow-hidden">
            <ConvRow
              name="Marina Costa"
              preview={last ? last.text : "Nova conversa"}
              sector="Vendas"
              time={last ? last.time : "09:41"}
              who={assigned ? "Júlia" : "Sem dono"}
              active
              unread={shown === 1}
            />
            {OTHERS.map((c) => <ConvRow key={c.name} {...c} />)}
          </ul>
        </div>

        {/* Conversa aberta */}
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Avatar name="Marina Costa" />
              <div>
                <p className="text-sm font-semibold leading-tight">Marina Costa</p>
                <p className="text-xs text-muted">{assigned ? "Atendendo: Júlia" : "Ninguém atendendo ainda"}</p>
              </div>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${assigned ? "bg-blue-soft text-blue" : "bg-soft text-faint"}`}>
              {assigned ? "Vendas" : "Sem setor"}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-2 bg-soft/60 px-4 py-4">
            {lines.map((l, i) =>
              l.kind === "event" ? (
                <p key={i} className="self-center rounded-full bg-paper px-3 py-1 text-[0.7rem] text-muted shadow-[0_0_0_1px_var(--color-line)]">
                  {l.text}
                </p>
              ) : (
                <Bubble key={i} line={l} />
              ),
            )}
            {typing && <p className="self-end text-xs text-faint">Júlia está escrevendo…</p>}
          </div>

          <div className="flex items-center gap-2 border-t border-line p-3">
            <span className="flex-1 truncate rounded-xl bg-soft px-3 py-2 text-xs text-faint">
              Escreva, ou digite / para uma resposta pronta
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue text-white">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>

        {/* Ficha do contato */}
        <div className="hidden flex-col gap-4 border-l border-line p-4 xl:flex">
          <div className="flex flex-col items-center gap-2 pt-2 text-center">
            <Avatar name="Marina Costa" big />
            <p className="text-sm font-semibold">Marina Costa</p>
            <p className="text-xs text-muted">(19) 9 8765-4321</p>
          </div>
          <div className="rounded-xl border border-line p-3">
            <p className="text-[0.7rem] text-faint">Negócio</p>
            <p className="mt-0.5 text-[0.8rem] font-semibold">Pedido de uniformes</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="rounded-full bg-green-soft px-2 py-0.5 text-[0.65rem] font-semibold text-green">Proposta</span>
              <span className="text-[0.8rem] font-semibold">R$ 2.400</span>
            </div>
          </div>
          <div className="rounded-xl border border-line p-3">
            <p className="text-[0.7rem] text-faint">Nota do time</p>
            <p className="mt-0.5 text-[0.75rem] leading-snug text-muted">Cliente desde março. Prefere entrega pela manhã.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Avatar({ name, big }: { name: string; big?: boolean }) {
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-blue-soft font-semibold text-blue ${big ? "size-12 text-sm" : "size-8 text-[0.7rem]"}`}>
      {initials}
    </span>
  );
}

function ConvRow({ name, preview, sector, time, who, active, unread }: {
  name: string; preview: string; sector: string; time: string; who: string; active?: boolean; unread?: boolean;
}) {
  return (
    <li className={`mx-2 mb-1 rounded-xl px-3 py-2.5 ${active ? "bg-blue-soft" : ""}`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-[0.8rem] font-semibold">{name}</span>
        <span className="shrink-0 text-[0.65rem] text-faint">{time}</span>
      </div>
      <div className="mt-0.5 flex items-center gap-1.5">
        <span className="truncate text-[0.72rem] text-muted">{preview}</span>
        {unread && <span className="size-2 shrink-0 rounded-full bg-blue" />}
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 text-[0.62rem]">
        <span className="rounded-full bg-paper px-2 py-px font-medium text-muted shadow-[0_0_0_1px_var(--color-line)]">{sector}</span>
        <span className="text-faint">{who}</span>
      </div>
    </li>
  );
}

function Bubble({ line }: { line: { kind: "in" | "out"; text: string; time: string } }) {
  const out = line.kind === "out";
  return (
    <div
      className={`max-w-[80%] rounded-2xl px-3 py-2 text-[0.8rem] leading-snug ${
        out ? "self-end rounded-br-md bg-blue text-white" : "self-start rounded-bl-md bg-paper shadow-[0_0_0_1px_var(--color-line)]"
      }`}
    >
      {line.text}
      <span className={`ml-2 inline-flex items-center gap-0.5 align-bottom text-[0.62rem] ${out ? "text-white/75" : "text-faint"}`}>
        {line.time}
        {out && (
          <svg viewBox="0 0 24 16" className="h-2.5 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 8.5l4 4L13 4M9 12.5l1 0L18 4" />
          </svg>
        )}
      </span>
    </div>
  );
}
