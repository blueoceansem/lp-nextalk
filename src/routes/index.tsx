import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, MessageCircle, Clock, Moon, Repeat, ShoppingCart, Bot, Headphones, BellRing,
  Filter, Zap, TrendingUp, Sparkles, Quote, Star, Send, CheckCircle2, Instagram, Store,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NexTalk.ai — Vendas e atendimento com IA no WhatsApp e Instagram" },
      { name: "description", content: "Agente de IA para e-commerce que atende e vende no WhatsApp e Instagram. A equipe da NexTalk.ai configura tudo para sua loja." },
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
  { icon: Repeat, title: "Perguntas repetidas", text: "Frete, tamanho, troca e “cadê meu pedido?”. Sua equipe responde às mesmas dúvidas o dia inteiro." },
  { icon: Moon, title: "Vendas fora do horário", text: "À noite e no fim de semana, clientes continuam comprando. Quando ninguém responde, o pedido pode escapar." },
  { icon: Clock, title: "O cliente compra de quem responde primeiro", text: "Quando a resposta demora, o cliente encontra o produto em outra loja." },
  { icon: Bot, title: "Chatbot difícil de configurar", text: "Montar fluxos, escrever prompts e corrigir respostas consome o tempo da sua equipe." },
];

const setupSteps = [
  { icon: MessageCircle, title: "Conversa de 30 minutos", text: "Entendemos sua loja, seus canais e as perguntas mais frequentes dos seus clientes." },
  { icon: Bot, title: "Configuramos para você", text: "Conectamos catálogo, estoque, frete e pedidos. A equipe configura o agente com as políticas da sua loja." },
  { icon: CheckCircle2, title: "Teste com clientes reais", text: "Veja o agente atendendo no número da sua loja e avalie o fluxo na prática." },
];

const solutions = [
  { icon: Bot, title: "Vende na conversa", text: "Encontra produtos, ajuda a escolher cor e tamanho, monta o carrinho e envia o link de checkout." },
  { icon: Headphones, title: "Resolve o pós-venda", text: "Responde a dúvidas sobre rastreio, trocas e devoluções com os dados e as políticas da loja." },
  { icon: BellRing, title: "Recupera vendas", text: "Retoma carrinhos abandonados e ajuda a levar campanhas no WhatsApp até a compra." },
  { icon: Filter, title: "Passa para um humano com contexto", text: "Quando o caso precisa da equipe, o agente encaminha a conversa com o histórico pronto." },
];

const comparison = [
  ["Configuração", "Você monta fluxos e escreve prompts", "Nossa equipe configura para você"],
  ["E-commerce", "Respostas genéricas", "Fluxos de variante, carrinho, checkout, rastreio e troca"],
  ["Cobrança", "Créditos de IA conforme o uso", "Por contato atendido, sem crédito de IA"],
  ["Suporte", "Tickets e documentação", "Equipe dedicada ao ajuste fino"],
  ["Sua marca", "Pode levar o cliente para fora da loja", "Atende no seu número e no seu checkout"],
];

const faq = [
  ["Preciso programar ou montar fluxos?", "Nossa equipe configura o agente com os dados da sua loja e faz o ajuste fino."],
  ["Funciona com a minha plataforma?", "A integração com Shopify é completa. Se você usa Nuvemshop, VTEX ou outra plataforma, avaliamos a integração na conversa."],
  ["Quais canais posso conectar?", "A NexTalk.ai atende no WhatsApp e no Instagram. Na demonstração, avaliamos os canais que sua loja usa."],
  ["E se a IA não souber responder?", "O agente encaminha a conversa para uma pessoa da equipe com o contexto pronto."],
  ["Como é a cobrança?", "A cobrança é por contato atendido no mês, sem créditos de IA."],
  ["Quanto tempo leva para ficar no ar?", "A equipe alinha o prazo com você após entender os canais, os dados e as políticas da sua loja."],
];

const testimonials = [
  { name: "João", role: "Gerente, CBD Com Receita", metric: "Da consulta à compra, sem fila", text: "Todo cliente que chega é atendido pelos agentes de IA da NexTalk.ai, do primeiro contato à compra. Quem ainda não tem receita sai com a consulta médica agendada. Quem já tem manda a receita, o agente lê, oferece os produtos certos e fecha a venda ali mesmo, no WhatsApp." },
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
          <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-muted px-4 py-2">Pedido pago</div>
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
    [true, "Pedido pago. Vamos avisar você quando ele sair para entrega."],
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
          <div className="mx-auto w-fit rounded-md border border-primary/40 bg-primary/15 px-3 py-1 text-lilac">Resolvido sem humano</div>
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

const WEBHOOK_URL = "https://hook.us1.make.com/fb1w5p4r9vgxqim4c5mc9mff9yxopac1";

function DemoForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(false);
    const fd = new FormData(e.currentTarget);
    const qs = new URLSearchParams(window.location.search);
    const payload: Record<string, string> = {};
    for (const k of ["nome", "email", "whatsapp", "loja", "plataforma", "faturamento", "conversas_por_dia"]) payload[k] = String(fd.get(k) ?? "").trim();
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]) payload[k] = qs.get(k) ?? "";
    const qualificado = payload.conversas_por_dia !== "Até 15";
    payload.lead_qualificado = String(qualificado);
    try {
      const res = await fetch(WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSent(true);
      const w = window as unknown as { fbq?: (...a: unknown[]) => void; dataLayer?: unknown[] };
      if (w.fbq) w.fbq("track", "Lead");
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "generate_lead" });
      if (qualificado) w.dataLayer.push({ event: "qualify_lead" });
    } catch {
      setError(true);
    } finally {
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
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <input required name="nome" className={field} placeholder="Seu nome completo" />
      <input required name="email" type="email" className={field} placeholder="E-mail" />
      <input required name="whatsapp" type="tel" className={field} placeholder="WhatsApp com DDD" />
      <input required name="loja" className={field} placeholder="Nome da loja" />
      <select required name="plataforma" defaultValue="" className={field}>
        <option value="" disabled>Qual plataforma de e-commerce você utiliza?</option>
        {["Shopify", "Nuvemshop", "VTEX", "Tray", "WooCommerce", "Loja Integrada", "Outra"].map((o) => <option key={o}>{o}</option>)}
      </select>
      <select required name="faturamento" defaultValue="" aria-label="Quanto sua loja fatura por mês?" className={field}>
        <option value="" disabled>Quanto sua loja fatura por mês?</option>
        <option>Ainda não faturo</option>
        <option>Até R$ 10 mil</option>
        <option>R$ 10 a 50 mil</option>
        <option>R$ 50 a 200 mil</option>
        <option>Acima de R$ 200 mil</option>
      </select>
      <label className="block text-sm font-semibold" htmlFor="conversas-por-dia">
        Quantas conversas sua loja recebe por dia (WhatsApp + Instagram)?
      </label>
      <select id="conversas-por-dia" required name="conversas_por_dia" defaultValue="" className={field}>
        <option value="" disabled>Selecione uma faixa</option>
        {["Até 15", "15 a 50", "50 a 150", "mais de 150"].map((range) => <option key={range}>{range}</option>)}
      </select>
      {error && <p role="alert" className="text-center text-sm font-medium text-destructive">Não foi possível enviar, tente novamente</p>}
      <button type="submit" disabled={sending} className="group flex w-full disabled:opacity-70 items-center justify-center gap-3 rounded-full bg-brand px-8 py-4 font-semibold text-secondary-foreground shadow-brand transition-all hover:-translate-y-0.5 hover:bg-secondary/90">
        <Send className="h-5 w-5 transition-transform group-hover:rotate-12" /> Solicite uma demonstração! <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

const headlines = {
  default: "Sua loja atende e vende no WhatsApp sozinha. E quem configura tudo",
  horario: "Seu cliente chama às 23h. Sua loja responde, monta o carrinho e fecha a venda.",
  chatbot: "Já testou chatbot e não funcionou? Aqui você não monta fluxo nenhum. A gente configura para você.",
};

function Index() {
  const [headline, setHeadline] = useState(headlines.default);
  useEffect(() => {
    const variant = new URLSearchParams(window.location.search).get("h");
    if (variant === "horario" || variant === "chatbot") setHeadline(headlines[variant]);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b border-transparent bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Logo />
          <a href="#demo" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-brand">Demonstração</a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-28 pt-16 md:pt-24">
        <Blobs />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <Reveal><Pill icon={Sparkles}>Para lojas com mais de 15 conversas por dia</Pill></Reveal>
            <Reveal delay={100}>
              <h1 className="mt-8 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-5xl xl:text-[3.4rem]">
                {headline}
                {headline === headlines.default && (
                  <>{" "}<span className="underline decoration-primary">é a nossa equipe</span>.</>
                )}
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                O agente de IA da NexTalk.ai tira dúvidas de produto, monta o carrinho, envia o checkout e responde sobre rastreio e troca. Atua 24h no WhatsApp e no Instagram, conectado ao catálogo e aos pedidos da sua loja.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-col items-start gap-5">
              <CTA label="Quero ver o agente na minha loja" />
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-whatsapp" /> Demonstração de 30 min · configuração por nossa conta · sem compromisso</p>
            </Reveal>
          </div>
          <Reveal delay={300}><PhoneMock /></Reveal>
        </div>
      </section>

      <div className="border-y border-border bg-card px-6 py-6 text-center">
        <p className="font-semibold">WhatsApp · Instagram · Integração completa com Shopify</p>
      </div>

      {/* PROBLEMA */}
      <section id="problema" className="relative bg-card px-6 py-28"><div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHead pill="O problema" pillIcon={Clock}
            title="Sua equipe passa o dia respondendo a mesma coisa. E a venda escapa nas horas em que ninguém responde." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => <FeatureCard key={p.title} {...p} i={i} tone={tones[i] ?? ""} />)}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHead pill="Configuração" pillIcon={Zap} title="Como funciona" />
          <div className="grid gap-6 md:grid-cols-3">
            {setupSteps.map((step, i) => <FeatureCard key={step.title} {...step} i={i} tone={tones[i]} />)}
          </div>
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section id="solucao" className="relative overflow-hidden px-6 py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHead pill="A solução" pillIcon={Bot}
            title="O que o agente faz"
            sub="Conecte sua loja com a integração completa da Shopify. O agente atende com os dados reais de catálogo, estoque, frete e pedidos." />
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((p, i) => <FeatureCard key={p.title} {...p} i={i} tone={tones[i] ?? ""} />)}
          </div>
        </div>
      </section>

      <section id="beneficios" className="bg-card px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHead pill="Comparativo" pillIcon={TrendingUp} title="Chatbot genérico × NexTalk.ai" />
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="bg-primary/10">
                <tr><th className="p-4" scope="col">Critério</th><th className="p-4" scope="col">Chatbot genérico</th><th className="p-4" scope="col">NexTalk.ai</th></tr>
              </thead>
              <tbody>
                {comparison.map(([label, generic, nextalk]) => (
                  <tr key={label} className="border-t border-border">
                    <th className="p-4 font-semibold" scope="row">{label}</th>
                    <td className="p-4 text-muted-foreground">{generic}</td>
                    <td className="p-4">{nextalk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <SectionHead pill="Demonstração" pillIcon={MessageCircle} title="Do produto ao checkout na mesma conversa" />
        <ChatMock />
      </section>

      {/* PROVA */}
      <section className="bg-card px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHead pill="Prova e confiança" pillIcon={Star}
            title={<>Lojas Shopify que usam a <span className="gradient-text">NexTalk.ai!</span></>}
            sub="Conheça quem usa a NexTalk.ai para atender e vender na loja." />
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
          <div className="mt-6">
            <p className="mb-3 font-semibold">Fluxo sob medida</p>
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

        </div>
      </section>

      <Divider />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHead pill="Perguntas frequentes" pillIcon={MessageCircle} title="Antes de solicitar uma demonstração" />
          <div className="space-y-3">
            {faq.map(([question, answer]) => (
              <details key={question} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="demo" className="relative overflow-hidden px-6 py-28">
        <Blobs />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Pill icon={Send}>Demonstração</Pill>
            <h2 className="mt-6 text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] md:text-5xl">Veja o agente atendendo os clientes da sua loja</h2>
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
