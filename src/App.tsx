import { useState } from 'react';
import {
  Heart,
  Calendar,
  Clock,
  ShieldCheck,
  Star,
  ChevronDown,
  Sparkles,
  MessageCircle,
} from 'lucide-react';

const prices = { minutes: 60, amount: 19 };

const concerns = [
  {
    icon: Heart,
    title: 'Не отпускают воспоминания',
    text: 'Мысли возвращаются к бывшему партнёру снова и снова, мешая жить настоящим.',
  },
  {
    icon: MessageCircle,
    title: 'Сложно принять разрыв',
    text: 'Обида, вина или растерянность не дают двигаться дальше с лёгким сердцем.',
  },
  {
    icon: Sparkles,
    title: 'Страшно начать заново',
    text: 'Кажется, что доверять и радоваться отношениям уже не получится.',
  },
];

const steps = [
  {
    title: 'Вы описываете ситуацию',
    text: 'Коротко рассказываете, что вас тревожит, — в любой удобной форме.',
  },
  {
    title: 'Разбираем переживания',
    text: 'Вместе находим, что держит вас в прошлом, и бережно работаем с этим.',
  },
  {
    title: 'Составляем путь к принятию',
    text: 'Вы получаете понятные шаги, чтобы отпустить и восстановить себя.',
  },
];

const reviews = [
  {
    name: 'Анна',
    text: 'После консультации впервые за полгода я почувствовала, что могу дышать спокойно. Спасибо!',
  },
  {
    name: 'Мария',
    text: 'Деликатно, внимательно, без осуждения. Я наконец перестала перечитывать старые переписки.',
  },
  {
    name: 'Елена',
    text: 'Один час дал больше, чем месяцы разговоров с подругами. Очень ценный опыт.',
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    {
      q: 'Как проходит консультация?',
      a: 'Онлайн по видеосвязи, 60 минут. Вам нужен только компьютер или телефон и спокойное место для разговора.',
    },
    {
      q: 'Я не готова делиться подробностями. Это нормально?',
      a: 'Совершенно. Мы говорим только о том, что вам комфортно обсудить, и в удобном для вас темпе.',
    },
    {
      q: 'Чем психолог поможет с расставанием?',
      a: 'Он поможет понять свои чувства, прожить их без вреда для себя и найти опору, чтобы двигаться дальше.',
    },
    {
      q: 'Что после консультации?',
      a: 'Вы получите конкретные шаги и практики. При желании можно записаться на следующую встречу.',
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((item, i) => (
        <div key={i} className="bg-paper rounded-2xl border border-line overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            aria-expanded={open === i}
          >
            <span className="font-semibold text-ink">{item.q}</span>
            <ChevronDown
              size={20}
              className={`shrink-0 text-olive transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
            />
          </button>
          {open === i && (
            <p className="px-5 pb-5 text-body/90 leading-relaxed">{item.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <header className="max-w-5xl mx-auto px-4 pt-6">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-xl text-ink">Пространство психологии</span>
          <a
            href="#booking"
            className="bg-deep text-white font-semibold px-5 py-2.5 rounded-full hover:bg-ink transition-colors"
          >
            Записаться
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-10 items-center py-14 md:py-20">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-[120%] text-ink mb-6">
              Как отпустить бывшего после расставания
            </h1>
            <p className="text-lg leading-[150%] text-body mb-8">
              Трудно отпустить бывшего после расставания? Обсудите переживания с психологом.
              Онлайн-консультация {prices.minutes} минут за {prices.amount}&nbsp;$.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#booking"
                className="bg-deep text-white font-semibold px-7 py-3.5 rounded-full hover:bg-ink transition-colors"
              >
                Записаться на консультацию
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8 text-sm text-muted">
              <span className="flex items-center gap-2">
                <Clock size={16} /> {prices.minutes} минут онлайн
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} /> Конфиденциально
              </span>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg bg-cream">
            <img
              src="https://images.pexels.com/photos/5253698/pexels-photo-5253698.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
              alt="Психологическая консультация"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </section>

        {/* Concerns */}
        <section className="py-14">
          <h2 className="text-2xl md:text-3xl font-extrabold text-ink leading-[120%] text-center mb-10">
            Знакомо?
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {concerns.map((c, i) => (
              <div key={i} className="bg-paper rounded-2xl border border-line p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center mb-4">
                  <c.icon size={24} className="text-deep" />
                </div>
                <h3 className="font-bold text-ink mb-2">{c.title}</h3>
                <p className="text-body/90 leading-[150%]">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className="py-14">
          <h2 className="text-2xl md:text-3xl font-extrabold text-ink leading-[120%] text-center mb-10">
            Как проходит консультация
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {steps.map((s, i) => (
              <div key={i} className="bg-paper rounded-2xl border border-line p-6">
                <span className="inline-flex w-9 h-9 items-center justify-center rounded-full bg-deep text-white font-bold mb-4">
                  {i + 1}
                </span>
                <h3 className="font-bold text-ink mb-2">{s.title}</h3>
                <p className="text-body/90 leading-[150%]">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="py-14">
          <h2 className="text-2xl md:text-3xl font-extrabold text-ink leading-[120%] text-center mb-10">
            Отзывы клиентов
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <div key={i} className="bg-paper rounded-2xl border border-line p-6">
                <div className="flex gap-1 text-leaf mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-body/90 leading-[150%] mb-4">«{r.text}»</p>
                <span className="font-semibold text-ink">{r.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Booking */}
        <section id="booking" className="py-14">
          <div className="bg-deep rounded-3xl px-6 py-12 md:px-14 text-center">
            <Calendar size={40} className="text-white/90 mx-auto mb-5" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-[120%] mb-4">
              Запишитесь на консультацию
            </h2>
            <p className="text-white/85 text-lg leading-[150%] mb-8 max-w-xl mx-auto">
              Онлайн, {prices.minutes} минут — {prices.amount}&nbsp;$. Оставьте заявку, и я свяжусь
              с вами, чтобы подобрать удобное время.
            </p>
            <a
              href="mailto:hello@psihologiya.space?subject=Запись%20на%20консультацию"
              className="inline-block bg-white text-deep font-bold px-8 py-4 rounded-full hover:bg-cream transition-colors"
            >
              Оставить заявку
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14">
          <h2 className="text-2xl md:text-3xl font-extrabold text-ink leading-[120%] text-center mb-10">
            Частые вопросы
          </h2>
          <Faq />
        </section>
      </main>

      <footer className="border-t border-line mt-8">
        <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-muted text-center">
          © {new Date().getFullYear()} Пространство психологии
        </div>
      </footer>
    </div>
  );
}
