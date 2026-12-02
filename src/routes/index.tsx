import sensebePrint from "@/assets/sensebe.jpg.asset.json";
import fastTennisPrint from "@/assets/fasttennis.jpg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { submitDemo } from "@/lib/demo.functions";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, MessageCircle, Clock, Moon, Repeat, ShoppingCart, Bot, Headphones, BellRing,
  Filter, Zap, TrendingUp, Users, Layers, Sparkles, Quote, Star, Send, CheckCircle2, Instagram, Store,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NexTalk.ai — Vendas e atendimento com IA no WhatsApp e Instagram" },
      { name: "description", content: "Agentes de IA que vendem e atendem 24h no WhatsApp e Instagram da sua loja Shopify." },
      { property: "og:title", content: "NexTalk.ai — Vendas e atendimento com IA" },
      { property: "og:description", content: "Automatize vendas e atendimento da sua loja no WhatsApp e Instagram, 24 horas por dia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${inView ? "in" : ""} ${className}`}>{children}</div>;
}

function Logo() {
  return (
    <a href="#top" className="flex items-center space-x-3">
      <img alt="NexTalk.ai" width={160} height={45} className="h-10 w-auto" src="/logo.svg" />
    </a>
  );
}

function CTA({ label = "Solicite uma demonstração!" }: { label?: string }) {
  return (
    <a href="#demo" className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 font-semibold text-secondary-foreground shadow-brand transition-all hover:-translate-y-0.5 hover:bg-secondary/90">
      <MessageCircle className="h-5 w-5 animate-wiggle" />
      {label}
      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Pill({ icon: Icon, children }: { icon: typeof Sparkles; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
      <Icon className="h-4 w-4 animate-pulse" /> {children}
    </span>
  );
}

function SectionHead({ pill, pillIcon, title, sub }: { pill: string; pillIcon: typeof Sparkles; title: ReactNode; sub?: ReactNode }) {
  return (
    <Reveal className="mx-auto mb-16 max-w-3xl text-center">
      <Pill icon={pillIcon}>{pill}</Pill>
      <h2 className="mt-6 text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] md:text-5xl">{title}</h2>
      {sub && <p className="mt-6 text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

function FeatureCard({ icon: Icon, title, text, i, tone }: { icon: typeof Sparkles; title: string; text: string; i: number; tone: string }) {
  return (
    <Reveal delay={i * 120}>
      <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-background/80 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-brand">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
        <div className={`icon-pop mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${tone}`}>
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="mb-3 text-xl font-semibold">{title}</h3>
        <p className="leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  );
}

const tones = ["bg-brand text-primary-foreground", "bg-brand text-primary-foreground", "bg-brand text-primary-foreground", "bg-brand text-primary-foreground"];

const problems = [
  { icon: Clock, title: "Resposta que demora, venda que esfria", text: "O cliente pergunta sobre um produto e espera. Se a resposta chega horas depois, o interesse já passou." },
  { icon: Moon, title: "Atendimento com hora para acabar", text: "Dúvidas à noite e no fim de semana ficam sem resposta, justamente quando muita gente está navegando e comprando." },
  { icon: Repeat, title: "Perguntas repetidas lotam o dia", text: "Frete, tamanho, prazo, troca e “cadê meu pedido?”. Você ou sua equipe passam o dia respondendo o mesmo, em vez de cuidar da operação e do crescimento da loja." },
  { icon: ShoppingCart, title: "Conversas que não viram pedido", text: "O cliente pede informação, monta o carrinho e some. Na correria, ninguém retoma o contato, e a venda fica para trás." },
];
const solutions = [
  { icon: Bot, title: "Venda completa na conversa", text: "O agente encontra o produto pelo que o cliente descreve, tira dúvidas, ajuda a escolher cor e tamanho, monta o carrinho, calcula o frete e envia o link de checkout." },
  { icon: Headphones, title: "Atendimento e pós-venda automáticos", text: "Rastreio, trocas, devoluções e políticas da loja respondidos na hora, com verificação de identidade antes de mostrar dados do pedido." },
  { icon: BellRing, title: "Avisos proativos no WhatsApp", text: "O cliente recebe o status do pedido a cada etapa, e quem deixou produtos no carrinho recebe um lembrete para concluir a compra." },
  { icon: Filter, title: "Funil de vendas organizado", text: "Cada conversa é acompanhada do primeiro contato até a compra, com follow-up automático para quem parou de responder." },
];
const benefits = [
  { icon: Zap, title: "Resposta imediata, a qualquer hora", text: "Seus clientes são atendidos em segundos, de dia, de noite e no fim de semana, sem fila." },
  { icon: TrendingUp, title: "Mais conversas viram pedidos", text: "O atendimento já conduz o cliente até o checkout, em vez de só responder perguntas." },
  { icon: Users, title: "Menos trabalho repetitivo para a equipe", text: "Os agentes resolvem as dúvidas do dia a dia. Quando um caso precisa de uma pessoa, a conversa é transferida com o contexto pronto." },
  { icon: Layers, title: "Um só atendimento em todos os canais", text: "WhatsApp e Instagram com a mesma inteligência e o mesmo histórico do cliente." },
];

const testimonials = [
  { name: "Camila Ribeiro", role: "Fundadora, Ateliê Flor de Lis", metric: "Atendimento 24h sem equipe extra", text: "Antes eu passava a noite respondendo frete e tamanho no WhatsApp. Hoje o agente resolve tudo, monta o carrinho e manda o link de checkout. Acordo com pedidos feitos de madrugada." },
  { name: "Rafael Monteiro", role: "Diretor de e-commerce, Urban Step", metric: "Mais conversas viram pedidos", text: "O lembrete de carrinho abandonado no WhatsApp trouxe de volta vendas que a gente simplesmente perdia. E o follow-up automático mantém o funil organizado sem ninguém precisar lembrar." },
  { name: "João", role: "Gerente, CBD Com Receita", metric: "Da consulta à compra, sem fila", text: "Todo cliente que chega é atendido pelos agentes de IA da NexTalk.ai, do primeiro contato à compra. Quem ainda não tem receita sai com a consulta médica agendada. Quem já tem manda a receita, o agente lê, oferece os produtos certos e fecha a venda ali mesmo, no WhatsApp." },
  { name: "Leandro", role: "Dono, Fast Tennis Praia Grande", metric: "Da dúvida à matrícula, sem reserva duplicada", text: "A NexTalk.ai virou a recepção da Fast Tennis. O agente tira dúvidas e qualifica cada lead, agenda aula experimental e personal com os horários reais e aluga quadra direto na agenda, sem reserva duplicada. Lembra o aluno na véspera, cuida da cobrança com educação e leva cada lead até a matrícula. Eu acompanho tudo pelos alertas e pelo resumo do dia no WhatsApp." },
];

const prints = [
  { src: sensebePrint.url, alt: "Conversa de venda no WhatsApp da SenseBe Natural", caption: "SenseBe · WhatsApp", pos: "center 12%" },
  { src: fastTennisPrint.url, alt: "Respostas automáticas no Instagram da Fast Tennis", caption: "Fast Tennis · Instagram", pos: "center 58%" },
];

const cases = [
  { name: "Gisela", role: "CEO da SenseBe Natural", store: "Loja Shopify" },
  { name: "Renata", role: "CEO da Vimm Active Wear", store: "Loja Shopify" },
];

function Blobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="animate-blob absolute -left-20 top-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="animate-blob absolute right-0 top-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl [animation-delay:-5s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-secondary/15 blur-3xl [animation-delay:-9s]" />
    </div>
  );
}

function ChatMock() {
  return (
    <div className="relative mx-auto mt-20 max-w-4xl">
      <div className="absolute inset-0 -rotate-3 transform rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl" />
      <div className="relative grid gap-6 rounded-3xl border border-border bg-background/80 p-6 shadow-brand backdrop-blur md:grid-cols-5">
        <div className="space-y-3 md:col-span-2">
          {[{ n: "Mariana", m: "Tem o vestido azul no M?", c: "WhatsApp" }, { n: "Lucas", m: "Cadê meu pedido?", c: "Instagram" }, { n: "Ana", m: "Qual o frete para SP?", c: "WhatsApp" }].map((x, i) => (
            <div key={x.n} className={`flex items-center gap-3 rounded-xl border border-border p-3 ${i === 0 ? "bg-primary/5" : "bg-card"}`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">{x.n[0]}</div>
              <div className="min-w-0 flex-1 text-left">
                <div className="flex items-center justify-between text-sm font-semibold">{x.n}
                  {x.c === "WhatsApp" ? <MessageCircle className="h-4 w-4 text-whatsapp" /> : <Instagram className="h-4 w-4 text-accent" />}
                </div>
                <p className="truncate text-xs text-muted-foreground">{x.m}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 text-left text-sm md:col-span-3">
          <div className="max-w-[80%] self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-2">Tem o vestido azul no M?</div>
          <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-brand px-4 py-2 text-primary-foreground">Tem sim! 💙 Restam 3 unidades. Já adicionei ao seu carrinho. Frete para seu CEP: R$ 14,90.</div>
          <div className="flex max-w-[85%] items-center gap-2 self-end rounded-2xl rounded-br-sm bg-secondary px-4 py-2 text-secondary-foreground"><CheckCircle2 className="h-4 w-4" /> Link de checkout enviado</div>
          <div className="flex gap-1 self-start rounded-2xl bg-muted px-4 py-3">
            {[0, 1, 2].map((d) => <span key={d} className="animate-typing h-2 w-2 rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 0.2}s` }} />)}
          </div>
        </div>
      </div>
      <div className="animate-float absolute -left-6 -top-6 hidden items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold shadow-brand md:flex"><Zap className="h-4 w-4 text-primary" /> 24h por dia</div>
      <div className="animate-float absolute -bottom-6 -right-6 hidden items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold shadow-brand [animation-delay:-2s] md:flex"><ShoppingCart className="h-4 w-4 text-accent" /> Venda fechada</div>
    </div>
  );
}

function PhoneMock() {
  const msgs: [boolean, string][] = [
    [false, "Oi! Tem o vestido azul no M? 👗"],
    [true, "Tem sim! Restam 3 unidades. Já adicionei ao seu carrinho. Frete para seu CEP: R$ 14,90 🚚"],
    [false, "Perfeito, pode fechar!"],
    [true, "Pronto! Aqui está seu link de checkout ✅"],
  ];
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <div className="absolute inset-0 scale-110 rounded-full bg-primary/25 blur-3xl" />
      <div className="relative rounded-[2.75rem] border-[6px] border-ink bg-ink p-0 shadow-brand">
        <div className="mx-auto mt-3 h-1.5 w-20 rounded-full bg-ink-2" />
        <div className="mt-3 flex items-center gap-3 border-b border-primary-foreground/10 bg-ink-2 px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-primary-foreground">N</div>
          <div><p className="text-sm font-semibold text-primary-foreground">NexTalk.ai</p><p className="flex items-center gap-1 text-xs text-whatsapp"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-whatsapp" />online agora</p></div>
        </div>
        <div className="space-y-3 rounded-b-[2.3rem] bg-ink px-4 pb-6 pt-4 text-xs text-primary-foreground">
          <div className="mx-auto w-fit rounded-md border border-primary/40 bg-primary/15 px-3 py-1 text-lilac">🛒 Carrinho abandonado detectado</div>
          {msgs.map(([bot, m], i) => (
            <div key={i} className={`max-w-[82%] rounded-2xl px-3 py-2 leading-relaxed ${bot ? "rounded-bl-sm bg-ink-2" : "ml-auto rounded-br-sm bg-secondary"}`}>{m}</div>
          ))}
          <div className="flex w-fit gap-1 rounded-2xl bg-ink-2 px-3 py-2.5">
            {[0, 1, 2].map((d) => <span key={d} className="animate-typing h-1.5 w-1.5 rounded-full bg-lilac" style={{ animationDelay: `${d * 0.2}s` }} />)}
          </div>
        </div>
      </div>
      <div className="animate-float absolute -left-16 top-1/3 hidden items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-brand md:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-primary-foreground"><Zap className="h-4 w-4" /></span>
        <div><p className="text-lg font-bold leading-none">24h</p><p className="text-[11px] text-muted-foreground">por dia</p></div>
      </div>
      <div className="animate-float absolute -right-14 bottom-16 hidden items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 shadow-brand [animation-delay:-2s] md:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-primary-foreground"><ShoppingCart className="h-4 w-4" /></span>
        <div><p className="text-sm font-bold leading-none">Venda</p><p className="text-[11px] text-muted-foreground">fechada</p></div>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-primary/30 to-transparent" />;
}

function DemoForm() {
  const send = useServerFn(submitDemo);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const pending = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const fields = new FormData(event.currentTarget);
    pending.current = true;
    setSending(true);
    setError(false);

    try {
      await send({ data: {
        nome: String(fields.get("nome") ?? ""),
        email: String(fields.get("email") ?? ""),
        whatsapp: String(fields.get("whatsapp") ?? ""),
        loja: String(fields.get("loja") ?? ""),
        plataforma: String(fields.get("plataforma") ?? ""),
      } });
      setSent(true);
    } catch {
      setError(true);
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  const field = "w-full rounded-xl border border-border bg-input px-4 py-3.5 outline-none transition focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/15";
  if (sent) return (
    <div className="py-12 text-center">
      <CheckCircle2 className="animate-float mx-auto h-16 w-16 text-primary" />
      <p className="mt-4 text-xl font-semibold">Recebemos seus dados!</p>
      <p className="mt-2 text-muted-foreground">Em breve entraremos em contato.</p>
    </div>
  );
  return (
    <form onSubmit={handleSubmit} aria-busy={sending} className="space-y-4 text-left">
      <input required name="nome" autoComplete="name" maxLength={120} aria-label="Seu nome completo" className={field} placeholder="Seu nome completo" />
      <input required name="email" type="email" autoComplete="email" maxLength={254} aria-label="E-mail" className={field} placeholder="E-mail" />
      <input required name="whatsapp" type="tel" autoComplete="tel" maxLength={40} aria-label="WhatsApp com DDD" className={field} placeholder="WhatsApp com DDD" />
      <input required name="loja" autoComplete="organization" maxLength={120} aria-label="Nome da loja" className={field} placeholder="Nome da loja" />
      <select required name="plataforma" aria-label="Plataforma de e-commerce" defaultValue="" className={field}>
        <option value="" disabled>Qual plataforma de e-commerce você utiliza?</option>
        {["Shopify", "Nuvemshop", "VTEX", "Tray", "WooCommerce", "Loja Integrada", "Outra"].map((o) => <option key={o}>{o}</option>)}
      </select>
      {error && <p role="alert" className="text-sm text-destructive">Não foi possível enviar sua solicitação. Tente novamente.</p>}
      <button type="submit" disabled={sending} className="disabled:opacity-60 group flex w-full items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 font-semibold text-secondary-foreground shadow-brand transition-all hover:-translate-y-0.5 hover:bg-secondary/90">
        <Send className="h-5 w-5 transition-transform group-hover:rotate-12" /> {sending ? "Enviando…" : "Solicite uma demonstração!"} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b border-transparent bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#problema" className="transition hover:text-primary">Problema</a>
            <a href="#solucao" className="transition hover:text-primary">Solução</a>
            <a href="#beneficios" className="transition hover:text-primary">Benefícios</a>
            <a href="#demo" className="rounded-full bg-brand px-5 py-2.5 text-primary-foreground shadow-brand transition hover:-translate-y-0.5">Demonstração</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-28 pt-16 md:pt-24">
        <Blobs />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Reveal><Pill icon={Sparkles}>Agentes de IA · E-commerce · WhatsApp</Pill></Reveal>
            <Reveal delay={100}>
              <h1 className="mt-8 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl xl:text-[3.4rem]">
                Automatize as vendas e o atendimento da sua loja no <span className="text-primary">WhatsApp e no Instagram</span>, 24 horas por dia.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Os agentes de IA da NexTalk.ai conversam com seus clientes, apresentam produtos, montam o carrinho, fecham a venda e resolvem o pós-venda. Tudo conectado à sua loja Shopify.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-col items-start gap-5">
              <CTA />
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-whatsapp" /> Fluxos prontos. Sem projeto de tecnologia.</p>
            </Reveal>
          </div>
          <Reveal delay={300}><PhoneMock /></Reveal>
        </div>
      </section>

      {/* PROBLEMA */}
      <section id="problema" className="relative bg-card px-6 py-28"><div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHead pill="O problema" pillIcon={Clock}
            title={<>Seus clientes chamam no WhatsApp e no Instagram. <span className="gradient-text">Quem está respondendo?</span></>}
            sub="Cada mensagem é uma venda em andamento. Quando a resposta demora ou não vem, o cliente compra em outro lugar." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => <FeatureCard key={p.title} {...p} i={i} tone={tones[i] ?? ""} />)}
          </div>
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section id="solucao" className="relative overflow-hidden px-6 py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHead pill="A solução" pillIcon={Bot}
            title={<>Agentes de IA que <span className="gradient-text">vendem e atendem</span> pelo WhatsApp e Instagram da sua loja.</>}
            sub="Conecte sua loja Shopify e ative os fluxos prontos. A NexTalk.ai atende cada cliente com os dados reais da loja: catálogo, estoque, frete e pedidos." />
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((p, i) => <FeatureCard key={p.title} {...p} i={i} tone={tones[i] ?? ""} />)}
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS - gradient band */}
      <section id="beneficios" className="relative overflow-hidden bg-brand-3 px-6 py-28 text-primary-foreground"><div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,var(--primary-foreground)_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium"><TrendingUp className="h-4 w-4 animate-pulse" /> Benefícios</span>
            <h2 className="mt-6 text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] md:text-5xl">Sua loja vende e atende o tempo todo, sem depender do dono.</h2>
            <p className="mt-6 text-lg opacity-90">Com vendas e atendimento automatizados no WhatsApp e no Instagram, cada cliente recebe resposta na hora e sua equipe ganha tempo para o que importa.</p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 120}>
                <div className="group h-full rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:bg-primary-foreground/15">
                  <div className="icon-pop mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-primary-foreground"><b.icon className="h-7 w-7" /></div>
                  <h3 className="mb-3 text-xl font-semibold">{b.title}</h3>
                  <p className="leading-relaxed opacity-90">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROVA */}
      <section className="bg-card px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHead pill="Prova e confiança" pillIcon={Star}
            title={<>Veja o que as empresas falam sobre a <span className="gradient-text">NexTalk.ai!</span></>}
            sub="Lojas que automatizaram vendas e atendimento no WhatsApp e no Instagram contam como a rotina mudou." />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-background/80 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-brand">
                  <div className="flex items-center justify-between">
                    <Quote className="icon-pop h-6 w-6 text-accent" />
                    <div className="flex gap-0.5 text-primary">{[...Array(5)].map((_, s) => <Star key={s} className="h-3.5 w-3.5 fill-current" />)}</div>
                  </div>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">“{t.text}”</p>
                  <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary"><TrendingUp className="h-3.5 w-3.5" /> {t.metric}</div>
                  <div className="mt-3 flex items-center gap-2.5 border-t border-border pt-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">{t.name[0]}</div>
                    <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="grid gap-5 sm:grid-cols-2">
              {prints.map((p, i) => (
                <Reveal key={p.alt} delay={i * 120}>
                  <figure className="overflow-hidden rounded-2xl border border-border bg-background shadow-brand">
                    <img src={p.src} alt={p.alt} loading="lazy" style={{ objectPosition: p.pos }} className="h-[440px] w-full object-cover sm:h-[520px] lg:h-[600px]" />
                    <figcaption className="px-3 py-2 text-center text-sm font-medium text-muted-foreground">{p.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="rounded-2xl border border-border bg-background/80 p-4">
              <Pill icon={Store}>Cases</Pill>
              <div className="mt-3 space-y-2">
                {cases.map((c) => (
                  <div key={c.name} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">{c.name[0]}</div>
                    <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{c.name}</p><p className="truncate text-xs text-muted-foreground">{c.role}</p></div>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">{c.store}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* FORM */}
      <section id="demo" className="relative overflow-hidden px-6 py-28">
        <Blobs />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Pill icon={Send}>Demonstração</Pill>
            <h2 className="mt-6 text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] md:text-5xl">Preencha os dados abaixo e veja a <span className="gradient-text">NexTalk.ai na prática!</span></h2>
            <div className="mt-10 flex items-center gap-4">
              <img src="/favicon.svg" alt="" width={56} height={56} className="animate-float" />
              <div className="flex gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-whatsapp/15 text-whatsapp"><MessageCircle className="h-6 w-6 animate-wiggle" /></span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent"><Instagram className="h-6 w-6 animate-wiggle [animation-delay:-1s]" /></span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              <div className="absolute inset-0 -rotate-3 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-2xl" />
              <div className="relative rounded-3xl border border-border bg-background p-8 shadow-brand md:p-10"><DemoForm /></div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border bg-card px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <Logo />
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} NexTalk.ai. Todos os direitos reservados.</p>
        </div>
      </footer>

      <a href="#demo" aria-label="WhatsApp" className="animate-float fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-brand transition hover:scale-110">
        <MessageCircle className="h-8 w-8" />
      </a>
    </div>
  );
}
