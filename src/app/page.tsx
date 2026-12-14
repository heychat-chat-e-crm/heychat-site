import type { ReactNode } from "react";
import {
  ArrowRight, ArrowLeftRight, Bot, CalendarCheck, Check, ClipboardList, Clock, EyeOff, GraduationCap, Headphones,
  LineChart, Lock, MessageCircle, Mic, Repeat, Search, ShieldCheck, UserMinus, Users, Workflow, Wrench,
} from "lucide-react";
import { InboxDemo } from "@/components/InboxDemo";
import { Logo } from "@/components/Logo";
import { whatsappUrl } from "@/config";

const NAV = [
  { href: "#problemas", label: "Problemas" },
  { href: "#como-trabalhamos", label: "Como trabalhamos" },
  { href: "#incluso", label: "O que inclui" },
  { href: "#duvidas", label: "Dúvidas" },
];

const PROBLEMS = [
  { icon: Clock, title: "Cliente esperando resposta", text: "Quem demora a responder perde a venda para o concorrente, e ninguém vê isso acontecer.", fix: "Cada conversa tem um responsável, e a automação responde na hora." },
  { icon: EyeOff, title: "Gestor no escuro", text: "O que acontece no WhatsApp fica no celular de cada um. Não dá para acompanhar nem cobrar.", fix: "Todas as conversas num lugar só, por setor, com histórico de quem fez o quê." },
  { icon: UserMinus, title: "Vendedor sai e leva os clientes", text: "A carteira de clientes vai embora junto com o celular da pessoa.", fix: "O número e as conversas são da empresa. Saiu, você tira o acesso." },
  { icon: Repeat, title: "Trabalho repetido o dia todo", text: "Horário, preço, segunda via, agendamento: o time gasta horas respondendo a mesma coisa.", fix: "Automações e IA cuidam do que se repete, e o time fica com o que vende." },
  { icon: ClipboardList, title: "Orçamento esquecido", text: "O cliente pediu orçamento, sumiu, e ninguém voltou a falar com ele.", fix: "Negócios e tarefas ligados à conversa, para ninguém cair no esquecimento." },
];

const STEPS = [
  { icon: Search, title: "Diagnóstico", text: "Entendemos como a sua empresa atende e vende hoje, onde perde clientes e o que dá para automatizar." },
  { icon: Workflow, title: "Implantação", text: "Conectamos os números da empresa, montamos setores, automações sob medida e a IA com o jeito de falar de vocês." },
  { icon: GraduationCap, title: "Treinamento", text: "Turmas para quem atende e uma turma para os gestores, para cada um saber o seu papel no dia a dia." },
  { icon: LineChart, title: "Acompanhamento", text: "Ficamos junto depois de ligar e, todo mês, olhamos os resultados com você e ajustamos o que for preciso." },
];

const INCLUDED = [
  { icon: Search, text: "Diagnóstico do atendimento e das vendas" },
  { icon: Workflow, text: "Automações montadas para os processos da empresa" },
  { icon: Bot, text: "IA inclusa, treinada com as informações da empresa" },
  { icon: Users, text: "Vários números de WhatsApp, cada um no seu setor" },
  { icon: GraduationCap, text: "Treinamento das equipes e dos gestores" },
  { icon: CalendarCheck, text: "Acompanhamento de perto nos primeiros 30 dias" },
  { icon: Headphones, text: "Suporte com resposta em até 4 horas" },
  { icon: Wrench, text: "Horas de ajuste e reunião de resultados todo mês" },
  { icon: ShieldCheck, text: "Sistema, servidor e cópias de segurança por nossa conta" },
];

const CONTROL = [
  { icon: Lock, title: "Cada um no seu setor", text: "Quem é de Vendas não abre a conversa do Financeiro." },
  { icon: ClipboardList, title: "Histórico de tudo", text: "Quem respondeu, transferiu ou mudou algo fica registrado." },
  { icon: ShieldCheck, title: "Acesso protegido", text: "Senha guardada com proteção forte e acesso que expira se ficar parado." },
  { icon: Users, title: "Os clientes ficam na empresa", text: "Se alguém sai, as conversas e o histórico continuam com vocês." },
];

const FAQ = [
  { q: "Vocês vendem um sistema?", a: "Não só. Vendemos a implantação: entender a sua empresa, montar as automações e a IA, treinar o time e acompanhar os resultados todo mês. O sistema HeyChat vem junto, como a ferramenta do dia a dia." },
  { q: "Como funciona o diagnóstico?", a: "É uma conversa para entender como a empresa atende e vende pelo WhatsApp hoje. Saímos dela com os pontos onde vocês perdem clientes e o que dá para automatizar. Não tem custo." },
  { q: "Preciso trocar de número?", a: "Não. Conectamos os números que a empresa já usa, e cada número pode mandar as conversas para um setor." },
  { q: "A IA responde sozinha pelos clientes?", a: "Ela responde o que for combinado com vocês, como dúvidas frequentes, horário e triagem, e passa a conversa para uma pessoa quando precisa." },
  { q: "Precisa instalar alguma coisa?", a: "Não. O HeyChat abre no navegador do computador, e cada pessoa entra com o próprio acesso." },
  { q: "Quanto custa?", a: "Depende do tamanho da operação: quantas pessoas atendem, quantos números e quantos processos vamos automatizar. Depois do diagnóstico mandamos uma proposta sob medida." },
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
          <CtaButton className="px-4 py-2 text-sm" short />
        </div>
      </header>

      <main id="conteudo">
        {/* Abertura: o serviço em uma frase */}
        <section className="mx-auto max-w-6xl px-5 pt-14 sm:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-green" />
            Automação e IA no WhatsApp para médias e grandes empresas
          </p>
          <h1 className="mt-5 max-w-4xl text-[2.4rem] font-bold leading-[1.08] sm:text-[3.4rem]">
            Implantamos automação e IA no atendimento da sua empresa
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Entendemos como a sua empresa vende e atende pelo WhatsApp, organizamos o processo, colocamos as automações
            e a IA para trabalhar e treinamos o seu time. Depois, acompanhamos os resultados com você todo mês.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CtaButton className="px-5 py-3" arrow />
            <a href="#como-trabalhamos" className="btn btn-outline px-5 py-3">Ver como trabalhamos</a>
          </div>

          <div className="mt-12">
            <InboxDemo />
          </div>
        </section>

        {/* Problemas que resolvemos */}
        <section id="problemas" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
          <div className="text-center">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-[2.6rem]">
              O WhatsApp da sua empresa está deixando dinheiro na mesa?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Quase toda empresa que vende pelo WhatsApp perde clientes nos mesmos pontos. A gente resolve cada um deles.
            </p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map(({ icon: Icon, title, text, fix }) => (
              <li key={title} className="flex flex-col rounded-2xl border border-line p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-blue-soft text-blue"><Icon className="size-5" aria-hidden /></span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-sm font-medium">
                  <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />{fix}
                </p>
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-white">
              <p className="text-xl font-semibold leading-snug">Mais vendas com a mesma equipe, e você enxergando tudo.</p>
              <CtaButton className="mt-5 self-start px-4 py-2.5 text-sm" short />
            </li>
          </ul>
        </section>

        {/* Como trabalhamos: bloco escuro */}
        <section id="como-trabalhamos" className="scroll-mt-24 px-3 sm:px-4">
          <div className="mx-auto max-w-[78rem] rounded-[32px] bg-ink px-5 py-16 text-white sm:px-10 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-center text-3xl font-bold leading-tight sm:text-[2.6rem]">Como trabalhamos</h2>
              <p className="mx-auto mt-4 max-w-lg text-center text-white/65">
                Não entregamos um sistema e vamos embora. Fazemos a mudança acontecer junto com o seu time.
              </p>
              <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {STEPS.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-9 place-items-center rounded-full bg-blue text-sm font-bold">{i + 1}</span>
                      <Icon className="size-5 text-white/50" aria-hidden />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                    <p className="mt-2 leading-relaxed text-white/65">{text}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex justify-center"><CtaButton className="px-5 py-3" arrow /></div>
            </div>
          </div>
        </section>

        {/* O que vem incluso */}
        <section id="incluso" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">O que vem incluso</h2>
              <p className="mt-4 max-w-md text-muted">
                Um serviço completo: da primeira conversa ao acompanhamento de todo mês. O pacote é montado pelo tamanho da sua operação.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {INCLUDED.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 rounded-2xl bg-soft p-4">
                  <Icon className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden />
                  <span className="font-medium leading-snug">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* O sistema por dentro */}
        <section id="sistema" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold text-blue">A ferramenta que vem junto</p>
            <h2 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-[2.6rem]">O HeyChat por dentro</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Tudo o que implantamos roda no HeyChat: o sistema onde o seu time atende, acompanha os clientes e vê as automações trabalhando.
            </p>
          </div>
          <div className="grid gap-16 [&>*]:min-w-0">
            <Feature
              title="Cada conversa no setor certo"
              text="Vendas, Suporte, Financeiro ou o que fizer sentido para a sua empresa. Cada número pode mandar as conversas para um setor, e a transferência é feita com um clique."
              points={["Vários números de WhatsApp na mesma caixa", "Transferência para outra pessoa ou setor", "Respostas prontas: digite / e escolha o texto"]}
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
              title="Automações e IA trabalhando"
              text="As automações que montamos para a sua empresa ficam num mapa visual: boas-vindas, triagem, perguntas e encaminhamento para o setor. Áudio, foto e arquivo funcionam dentro da conversa."
              points={["Automações montadas num mapa visual", "IA que responde o combinado e chama uma pessoa", "Player de áudio e resposta citando a mensagem"]}
              visual={<MediaVisual />}
            />
          </div>
        </section>

        {/* Controle */}
        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">Seus clientes ficam com a empresa</h2>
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

        {/* Chamada para o diagnóstico */}
        <section id="diagnostico" className="mx-auto max-w-6xl scroll-mt-24 px-5">
          <div className="rounded-[28px] bg-blue-soft px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl font-bold leading-tight sm:text-[2.6rem]">Comece pelo diagnóstico</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Uma conversa sem custo para entender como a sua empresa atende hoje. Mostramos onde vocês perdem clientes
              e o que dá para automatizar, e montamos uma proposta do tamanho da sua operação.
            </p>
            <div className="mt-8 flex justify-center"><CtaButton className="px-5 py-3" arrow /></div>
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
          <p className="text-sm text-faint">© {new Date().getFullYear()} HeyChat. Automação e IA no atendimento pelo WhatsApp.</p>
        </div>
      </footer>
    </>
  );
}

/** Botão principal do site: abre o WhatsApp do HeyChat com a mensagem pedindo o diagnóstico. */
function CtaButton({ className = "", arrow, short }: { className?: string; arrow?: boolean; short?: boolean }): ReactNode {
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${className}`}>
      <MessageCircle className="size-4" aria-hidden />
      {short ? "Agendar diagnóstico" : "Agendar diagnóstico gratuito"}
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
