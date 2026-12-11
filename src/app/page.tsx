import type { ReactNode } from "react";
import {
  ArrowRight, ArrowLeftRight, Check, Globe, History, Lock, MessageCircle, Mic, ShieldCheck, Smartphone, UserCheck, Users,
} from "lucide-react";
import { InboxDemo } from "@/components/InboxDemo";
import { Logo } from "@/components/Logo";
import { whatsappUrl } from "@/config";

const NAV = [
  { href: "#recursos", label: "Recursos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#planos", label: "Planos" },
  { href: "#duvidas", label: "Dúvidas" },
];

const PROMISES = [
  { icon: Smartphone, text: "Usa o número que a empresa já tem." },
  { icon: Globe, text: "Abre no navegador, sem instalar nada." },
  { icon: UserCheck, text: "Cada conversa tem um responsável." },
  { icon: Lock, text: "Cada setor vê só o que é dele." },
];

const STEPS = [
  { title: "Conecte o número", text: "Leia um QR code com o WhatsApp da empresa, como no WhatsApp do computador." },
  { title: "Chame o time", text: "Convide as pessoas, cada uma com o próprio acesso, e separe por setor." },
  { title: "Atendam juntos", text: "As conversas chegam para o time e ninguém responde a mesma pessoa duas vezes." },
];

const CONTROL = [
  { icon: Lock, title: "Cada um no seu setor", text: "Quem é de Vendas não abre a conversa do Financeiro." },
  { icon: History, title: "Histórico de tudo", text: "Quem respondeu, transferiu ou mudou algo fica registrado por 180 dias." },
  { icon: ShieldCheck, title: "Acesso protegido", text: "Senha guardada com proteção forte e acesso que expira se ficar parado." },
  { icon: Users, title: "Os clientes ficam na empresa", text: "Se alguém sai, você tira o acesso e as conversas continuam com vocês." },
];

const FAQ = [
  { q: "Preciso trocar de número?", a: "Não. Você conecta o número que a empresa já usa, lendo um QR code." },
  { q: "Precisa instalar alguma coisa?", a: "Não. O HeyChat abre no navegador do computador. Cada pessoa entra com o próprio acesso." },
  { q: "Quantas pessoas podem atender?", a: "Quantas a empresa precisar. O plano é montado pelo tamanho do seu time." },
  { q: "E se alguém sair da empresa?", a: "Você tira o acesso da pessoa. As conversas e o histórico continuam com a empresa." },
  { q: "Quanto custa?", a: "Depende de quantas pessoas atendem e de quantas conversas chegam por mês. Chame a gente no WhatsApp e montamos o plano com você." },
];

export default function Home() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2">
        Pular para o conteúdo
      </a>

      {/* Menu flutuante */}
      <header className="sticky top-0 z-40 px-4 pt-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-line bg-soft/90 py-2 pl-4 pr-2 backdrop-blur">
          <a href="#" aria-label="HeyChat, início"><Logo /></a>
          <nav aria-label="Seções" className="hidden gap-7 text-sm text-muted md:flex">
            {NAV.map((n) => <a key={n.href} href={n.href} className="hover:text-ink">{n.label}</a>)}
          </nav>
          <WhatsAppButton className="px-4 py-2 text-sm" />
        </div>
      </header>

      <main id="conteudo">
        {/* Abertura: a proposta em uma frase */}
        <section className="mx-auto max-w-6xl px-5 pt-14 sm:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-green" />
            Atendimento pelo WhatsApp para empresas com time
          </p>
          <h1 className="mt-5 max-w-3xl text-[2.4rem] font-bold leading-[1.08] sm:text-[3.4rem]">
            Um WhatsApp para a empresa toda atender junto
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            O HeyChat coloca as conversas do número da empresa numa caixa de entrada do time.
            Cada conversa tem um responsável, fica no setor certo e mostra o histórico do cliente ao lado.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <WhatsAppButton className="px-5 py-3" arrow />
            <a href="#como-funciona" className="btn btn-outline px-5 py-3">Ver como funciona</a>
          </div>

          <div className="mt-12">
            <InboxDemo />
          </div>
        </section>

        {/* O que o cliente ganha, em quatro frases */}
        <section className="mx-auto max-w-6xl px-5 py-20 text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight sm:text-[2.6rem]">
            Um número. O time inteiro.<br />Nenhuma conversa perdida.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Chega de celular passando de mão em mão e de cliente esperando porque ninguém viu a mensagem.
          </p>
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map(({ icon: Icon, text }) => (
              <li key={text} className="rounded-2xl border border-line p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-blue-soft text-blue"><Icon className="size-5" aria-hidden /></span>
                <p className="mt-4 font-semibold leading-snug">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Recursos, um por vez */}
        <section id="recursos" className="mx-auto grid max-w-6xl scroll-mt-24 gap-16 px-5 pb-20 [&>*]:min-w-0">
          <Feature
            title="Cada conversa no setor certo"
            text="Separe o atendimento em Vendas, Suporte, Financeiro ou o que fizer sentido. Passe a conversa para outra pessoa ou setor com um clique, e o cliente nem percebe a troca."
            points={["Conversas abertas, pendentes e resolvidas", "Transferência para outra pessoa ou setor", "Respostas prontas: digite / e escolha o texto"]}
            visual={<SectorsVisual />}
          />
          <Feature
            reverse
            title="O cliente inteiro do lado da conversa"
            text="Ficha do contato, notas do time, tarefas e negócios em andamento ficam ao lado do chat. Quem pega a conversa já sabe com quem está falando."
            points={["Negócios com etapa e valor", "Notas que só o time vê", "Tarefas com prazo"]}
            visual={<ContactVisual />}
          />
          <Feature
            title="Áudio, foto, arquivo e automações"
            text="Ouça áudios, mande fotos e documentos e responda citando a mensagem do cliente. Para o que se repete, monte num mapa a automação: boas-vindas, perguntas e encaminhar para o setor."
            points={["Player de áudio dentro da conversa", "Responder citando a mensagem", "Automações montadas num mapa visual"]}
            visual={<MediaVisual />}
          />
        </section>

        {/* Como funciona: bloco escuro */}
        <section id="como-funciona" className="scroll-mt-24 px-3 sm:px-4">
          <div className="mx-auto max-w-[78rem] rounded-[32px] bg-ink px-5 py-16 text-white sm:px-10 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-3xl font-bold leading-tight sm:text-[2.6rem]">Começa a funcionar no mesmo dia</h2>
              <p className="mx-auto mt-4 max-w-lg text-center text-white/65">Três passos, sem técnico e sem trocar de número.</p>
              <ol className="mt-12 grid gap-4 md:grid-cols-3">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <span className="grid size-9 place-items-center rounded-full bg-blue text-sm font-bold">{i + 1}</span>
                    <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-white/65">{s.text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex justify-center"><WhatsAppButton className="px-5 py-3" arrow /></div>
            </div>
          </div>
        </section>

        {/* Controle para empresa com time */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">Controle para empresa com time</h2>
              <p className="mt-4 max-w-md text-muted">
                Quanto mais gente atendendo, mais importa saber quem vê cada conversa e quem fez cada coisa.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {CONTROL.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl bg-soft p-5">
                  <Icon className="size-5 text-blue" aria-hidden />
                  <h3 className="mt-3 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="mx-auto max-w-6xl scroll-mt-24 px-5">
          <div className="rounded-[28px] bg-blue-soft px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">Um plano do tamanho do seu time</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Conte quantas pessoas atendem e quantas conversas chegam por mês.
              Montamos o plano e mostramos o HeyChat funcionando com o seu caso.
            </p>
            <div className="mt-8 flex justify-center"><WhatsAppButton className="px-5 py-3" arrow /></div>
          </div>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-5 py-20 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">Dúvidas</h2>
            <p className="mt-4 text-muted">Não achou a sua? Pergunte pelo WhatsApp.</p>
          </div>
          <div className="grid gap-2">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line px-5 open:bg-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-xl leading-none text-faint transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p className="text-sm text-faint">© {new Date().getFullYear()} HeyChat. Atendimento pelo WhatsApp para o time inteiro.</p>
        </div>
      </footer>
    </>
  );
}

function WhatsAppButton({ className = "", arrow }: { className?: string; arrow?: boolean }): ReactNode {
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>
      <MessageCircle className="size-4" aria-hidden />
      Falar no WhatsApp
      {arrow && <ArrowRight className="size-4" aria-hidden />}
    </a>
  );
}

function Feature({ title, text, points, visual, reverse }: {
  title: string; text: string; points: string[]; visual: ReactNode; reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 [&>*]:min-w-0">
      <div className={reverse ? "lg:order-2" : ""}>
        <h2 className="text-3xl font-bold leading-tight">{title}</h2>
        <p className="mt-4 leading-relaxed text-muted">{text}</p>
        <ul className="mt-6 grid gap-2.5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[0.95rem]">
              <Check className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden />{p}
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 overflow-hidden rounded-[24px] border border-line bg-soft p-4 sm:p-8" aria-hidden>{visual}</div>
    </div>
  );
}

/* Desenhos simples de cada recurso, no mesmo estilo da tela do topo. */

function SectorsVisual() {
  return (
    <div className="grid gap-3 [&>*]:min-w-0">
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full bg-ink px-3 py-1.5 text-white">Vendas  12</span>
        <span className="rounded-full bg-paper px-3 py-1.5 text-muted shadow-[0_0_0_1px_var(--color-line)]">Suporte  7</span>
        <span className="rounded-full bg-paper px-3 py-1.5 text-muted shadow-[0_0_0_1px_var(--color-line)]">Financeiro  3</span>
      </div>
      <div className="rounded-2xl bg-paper p-4 shadow-[0_0_0_1px_var(--color-line)]">
        <p className="text-sm font-semibold">Transferir conversa</p>
        <p className="mt-0.5 text-xs text-muted">Pedro Alves vai para outro setor</p>
        <div className="mt-3 grid gap-2 text-sm">
          <span className="flex items-center justify-between rounded-xl border border-line px-3 py-2"><span className="flex items-center gap-2"><ArrowLeftRight className="size-4 text-faint" />Financeiro</span><span className="text-xs text-faint">Carlos, Bia</span></span>
          <span className="flex items-center justify-between rounded-xl border border-blue bg-blue-soft px-3 py-2 font-semibold text-blue"><span className="flex items-center gap-2"><Check className="size-4" />Suporte</span><span className="text-xs font-medium">Ana</span></span>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-2xl bg-paper px-4 py-3 text-sm shadow-[0_0_0_1px_var(--color-line)]">
        <span className="rounded-md bg-soft px-1.5 font-mono text-xs text-muted">/</span>
        <span className="text-muted">horario</span>
        <span className="ml-auto min-w-0 truncate text-xs text-faint">Atendemos de seg. a sex., das 8h às 18h.</span>
      </div>
    </div>
  );
}

function ContactVisual() {
  return (
    <div className="grid gap-3 [&>*]:min-w-0">
      <div className="flex items-center gap-3 rounded-2xl bg-paper p-4 shadow-[0_0_0_1px_var(--color-line)]">
        <span className="grid size-11 place-items-center rounded-full bg-blue-soft text-sm font-semibold text-blue">MC</span>
        <div>
          <p className="font-semibold">Marina Costa</p>
          <p className="text-xs text-muted">Cliente desde março</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs [&_p:last-child]:whitespace-nowrap">
        {[["Proposta", "R$ 2.400"], ["Conversas", "18"], ["Tarefas", "2"]].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-paper p-3 shadow-[0_0_0_1px_var(--color-line)]">
            <p className="text-faint">{k}</p>
            <p className="mt-1 text-base font-bold">{v}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-paper p-4 text-sm shadow-[0_0_0_1px_var(--color-line)]">
        <p className="flex items-center gap-2"><span className="size-4 rounded border border-line" />Enviar orçamento revisado<span className="ml-auto text-xs text-faint">hoje</span></p>
        <p className="mt-2.5 flex items-center gap-2 text-faint line-through"><span className="grid size-4 place-items-center rounded bg-blue text-white"><Check className="size-3" /></span>Confirmar endereço</p>
      </div>
    </div>
  );
}

function MediaVisual() {
  return (
    <div className="grid gap-3 [&>*]:min-w-0">
      <div className="flex items-center gap-3 self-start rounded-2xl rounded-bl-md bg-paper p-3 shadow-[0_0_0_1px_var(--color-line)]">
        <span className="grid size-8 place-items-center rounded-full bg-blue text-white"><Mic className="size-4" /></span>
        <span className="flex h-6 items-center gap-[3px]">
          {[8, 14, 20, 12, 18, 24, 10, 16, 22, 12, 8, 18, 14, 10, 20, 12].map((h, i) => (
            <span key={i} className={`w-[3px] rounded-full ${i < 6 ? "bg-blue" : "bg-line"}`} style={{ height: h }} />
          ))}
        </span>
        <span className="text-xs text-faint">0:24</span>
      </div>
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-blue p-3 text-sm text-white">
        <p className="rounded-lg border-l-2 border-white/60 bg-white/15 px-2 py-1 text-xs text-white/85">Áudio de Loja Vila Nova</p>
        <p className="mt-1.5">Recebido! Já separei os itens que você pediu.</p>
      </div>
      <div className="flex items-center gap-2 rounded-2xl bg-paper p-3 text-xs font-medium shadow-[0_0_0_1px_var(--color-line)]">
        <span className="rounded-lg bg-soft px-2.5 py-1.5">Mensagem chega</span>
        <ArrowRight className="size-3.5 text-faint" />
        <span className="rounded-lg bg-soft px-2.5 py-1.5">Boas-vindas</span>
        <ArrowRight className="size-3.5 text-faint" />
        <span className="rounded-lg bg-blue-soft px-2.5 py-1.5 text-blue">Vendas</span>
      </div>
    </div>
  );
}
