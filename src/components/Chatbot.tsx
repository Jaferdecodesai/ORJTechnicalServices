import { useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Bot, CheckCircle2, MessageSquareText, Sparkles, X } from 'lucide-react';
import { buildLeadMailto, submitLead, type LeadPayload } from '../api';
import { allServices, company, serviceCategories } from '../data';

type Message = { id: number; role: 'assistant' | 'user'; text: string };
type LeadStep = 'idle' | 'name' | 'contact' | 'service' | 'details' | 'submitting' | 'done';

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    text: 'Welcome to ORJ. Ask me about any service, response time, licensing, location or recent work. I can also prepare a quote request for the team.',
  },
];

function answerCompanyQuestion(input: string) {
  const query = input.toLowerCase();
  const matchedService = allServices.find((item) =>
    item.name.toLowerCase().split(/\s|&/).filter((word) => word.length > 4).some((word) => query.includes(word)),
  );

  if (matchedService) {
    return `${matchedService.name} is part of ${matchedService.category}. ${matchedService.description} I can collect your details for an itemised quotation.`;
  }
  if (/service|what do you do|offer|trade/.test(query)) {
    return `ORJ covers 36 services across twelve trades: ${serviceCategories.map((item) => item.name).join(', ')}.`;
  }
  if (/manpower|worker|workforce|technician|labour|staff|crew/.test(query)) {
    return 'ORJ supplies and coordinates skilled technical manpower across twelve disciplines and 36 services. Share the trade, site, timing and scope, and I can prepare a request for the team.';
  }
  if (/hour|open|24|emergency|response|available/.test(query)) {
    return 'ORJ is open 24 hours a day, 7 days a week, and aims to respond in under one hour.';
  }
  if (/where|address|office|location|deira/.test(query)) {
    return `The ORJ office is at ${company.address}. The team serves Dubai and the wider UAE.`;
  }
  if (/phone|call|whatsapp|contact|email/.test(query)) {
    return `Call or WhatsApp ORJ directly on ${company.primaryPhone}, or email ${company.email}.`;
  }
  if (/license|licensed|insured|dewa|certif/.test(query)) {
    return `ORJ is a licensed Dubai technical services company, Trade Licence No. ${company.license}, with certified engineers and DEWA-approved works.`;
  }
  if (/price|cost|quote|quotation|estimate/.test(query)) {
    return 'Quotations are itemised after the team understands the work and, where needed, carries out a free site assessment. Choose “Request a quote” below and I will collect the details.';
  }
  if (/project|portfolio|recent|therapy|chamber|tiling|fit-out/.test(query)) {
    return 'Recent work includes a red light therapy chamber installed from crate to commissioning, and a high-rise apartment fit-out with wet-area work, first fix and large-format tiling.';
  }
  if (/hello|hi|hey|good morning|good evening/.test(query)) {
    return 'Hello. Tell me what system or space you need help with, and I will point you to the right ORJ service.';
  }
  return 'ORJ supplies skilled technical people for work involving power, water, air, automation, security, machinery, fit-out and ongoing maintenance. Describe the site and requirement and I will identify the closest service, or prepare a quote request.';
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [step, setStep] = useState<LeadStep>('idle');
  const [lead, setLead] = useState<Partial<LeadPayload>>({ source: 'chatbot' });
  const [error, setError] = useState('');
  const [mailFallbackUrl, setMailFallbackUrl] = useState('');
  const idRef = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);

  const placeholder = useMemo(() => {
    if (step === 'name') return 'Your full name';
    if (step === 'contact') return 'Phone or email';
    if (step === 'service') return 'Service or type of work';
    if (step === 'details') return 'Location and job details';
    return 'Ask ORJ a question';
  }, [step]);

  function addMessage(role: Message['role'], text: string) {
    setMessages((current) => [...current, { id: idRef.current++, role, text }]);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }));
  }

  function beginLead() {
    setError('');
    setMailFallbackUrl('');
    setStep('name');
    addMessage('assistant', 'I will send a concise request to the ORJ admin team. What is your full name?');
  }

  async function handleMessage(raw: string) {
    const value = raw.trim();
    if (!value || step === 'submitting') return;
    addMessage('user', value);
    setInput('');
    setError('');

    if (step === 'name') {
      setLead((current) => ({ ...current, name: value }));
      setStep('contact');
      addMessage('assistant', 'What phone number or email should the team use to reach you?');
      return;
    }
    if (step === 'contact') {
      const isEmail = value.includes('@');
      setLead((current) => ({ ...current, [isEmail ? 'email' : 'phone']: value }));
      setStep('service');
      addMessage('assistant', 'Which service or type of technical work do you need?');
      return;
    }
    if (step === 'service') {
      setLead((current) => ({ ...current, service: value }));
      setStep('details');
      addMessage('assistant', 'Finally, describe the job and include the Dubai location or area if you know it.');
      return;
    }
    if (step === 'details') {
      const payload = { ...lead, message: value } as LeadPayload;
      setStep('submitting');
      addMessage('assistant', 'Sending your request to the ORJ team now.');
      try {
        const result = await submitLead(payload);
        if (!result.delivered) setMailFallbackUrl(buildLeadMailto(payload));
        setStep('done');
        addMessage('assistant', `Your request is recorded. ORJ aims to respond within one hour. For an immediate conversation, WhatsApp ${company.primaryPhone}.`);
      } catch (submitError) {
        setStep('details');
        setError(submitError instanceof Error ? submitError.message : 'Could not send the request.');
        addMessage('assistant', `I could not complete the delivery. You can still WhatsApp ${company.primaryPhone} or email ${company.email}.`);
      }
      return;
    }

    if (/quote|quotation|book|site visit|get started/.test(value.toLowerCase())) {
      beginLead();
      return;
    }
    setTimeout(() => addMessage('assistant', answerCompanyQuestion(value)), 140);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void handleMessage(input);
  }

  return (
    <>
      <button
        className={`chat-launcher ${open ? 'chat-launcher--open' : ''}`}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close ORJ assistant' : 'Open ORJ assistant'}
        aria-expanded={open}
      >
        {open ? <X size={22} /> : <MessageSquareText size={23} />}
        {!open && <span>Ask ORJ</span>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.section
            className="chat-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            aria-label="ORJ company assistant"
          >
            <header className="chat-panel__header">
              <div className="chat-avatar"><Bot size={21} /></div>
              <div>
                <strong>ORJ Assistant</strong>
                <span><i />Company knowledge & enquiries</span>
              </div>
              <Sparkles size={18} aria-hidden="true" />
            </header>
            <div className="chat-panel__messages" ref={scrollRef} aria-live="polite">
              {messages.map((message) => (
                <div key={message.id} className={`chat-message chat-message--${message.role}`}>
                  {message.text}
                </div>
              ))}
              {step === 'done' && (
                <>
                  <div className="chat-complete"><CheckCircle2 size={18} /> Request captured</div>
                  {mailFallbackUrl && <a className="chat-mail-fallback" href={mailFallbackUrl}>Send a copy by email</a>}
                </>
              )}
            </div>
            {step === 'idle' && (
              <div className="chat-quick-actions">
                <button type="button" onClick={beginLead}>Request a quote</button>
                <button type="button" onClick={() => void handleMessage('What services do you offer?')}>Services</button>
                <button type="button" onClick={() => void handleMessage('What are your hours?')}>24/7 support</button>
              </div>
            )}
            {error && <p className="chat-error">{error}</p>}
            <form className="chat-panel__input" onSubmit={onSubmit}>
              <label className="sr-only" htmlFor="orj-chat-input">{placeholder}</label>
              <input
                id="orj-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={placeholder}
                disabled={step === 'submitting' || step === 'done'}
                autoComplete="off"
              />
              <button type="submit" aria-label="Send message" disabled={!input.trim() || step === 'submitting' || step === 'done'}>
                <ArrowUp size={19} />
              </button>
            </form>
            <p className="chat-privacy">Details are used only to respond to your enquiry.</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
