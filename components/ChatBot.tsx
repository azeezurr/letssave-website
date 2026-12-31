'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

interface Message {
    id: string;
    text: string;
    role: 'user' | 'assistant';
    timestamp: Date;
}

const quickActions = [
    { label: 'Learn about features', value: 'features' },
    { label: 'Schedule a demo', value: 'demo' },
    { label: 'Pricing information', value: 'pricing' },
    { label: 'Industry solutions', value: 'industries' }
];

const responses: Record<string, string> = {
    features: "LetsSave (powered by DMS-Q1 v1.5.17) offers 24+ enterprise capabilities including:\n\n• Document Management, versioning, check-in/out & WORM legal hold\n• SAP S/4HANA & ECC aqilink (ArchiveLink 7.00 & CMIS 1.1)\n• AI & Model Context Protocol (MCP) with local Ollama by default\n• Visual BPMN 2.0 Designer with parallel branches & ISO-8601 timers\n• Policy Governance with version diff & compliance evidence export\n• Watermarked Secure Viewer & ABAC Policy Server\n• OpenSearch full-text + Qdrant vector RAG search\n• Plugin Studio & versioned OpenAPI\n• Multi-Language support (12 locales: EN, AR, BN, HI, ES, JA, ZH, KN, TA, TE & more)\n• Flexible Billing (AWS Marketplace, Stripe, Razorpay)\n\nWhich feature would you like to know more about?",
    demo: "Great! I'd love to help you schedule a demo. Please click the 'Schedule Demo' button at the top of the page, or email us directly at sales@letssave.in with your preferred date and time. Our team typically responds within 24 hours.",
    pricing: "LetsSave offers flexible evaluation and production plans starting at $10/user/month:\n\n• Team: Departmental vault, OCR, search, secure viewer & 12 locales\n• Professional: Cases, SLA timers, parallel BPM workflows, governance diff & local Ollama/MCP AI\n• Enterprise: WORM archive, SAP aqilink (ArchiveLink/CMIS), Plugin Studio & air-gapped install\n\nBilling is supported via AWS Marketplace, Stripe, and Razorpay. Contact sales@letssave.in or schedule a demo to tailor your rollout.",
    industries: "LetsSave serves regulated industries including:\n\n• Healthcare: HIPAA compliance, patient records\n• Finance: SOC2 & SEC 17a-4 compliance, WORM vault\n• Legal: Contract management, legal hold, case files\n• Government: Air-gapped install, classification markings\n• Manufacturing & Engineering: SAP aqilink, CAD conversion, ISO compliance\n\nWhich industry are you in?"
};

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [showQuickActions, setShowQuickActions] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (messages.length === 0) {
            setMessages([{
                id: '1',
                text: "👋 Hi! I'm your LetsSave AI assistant. I can help you:\n\n• Learn about our features\n• Schedule a demo\n• Get pricing information\n• Explore industry solutions\n\nHow can I assist you today?",
                role: 'assistant',
                timestamp: new Date()
            }]);
        }
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleQuickAction = (action: string) => {
        const userMessage: Message = {
            id: Date.now().toString(),
            text: quickActions.find(a => a.value === action)?.label || action,
            role: 'user',
            timestamp: new Date()
        };

        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: responses[action] || "I'm here to help! Please ask me about features, pricing, demos, or industry solutions.",
            role: 'assistant',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage, assistantMessage]);
        setShowQuickActions(false);
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputValue,
            role: 'user',
            timestamp: new Date()
        };

        // Simple keyword matching for responses
        let responseText = "Thank you for your question! For detailed information, please:\n\n• Email us at sales@letssave.in\n• Schedule a demo using the button above\n• Explore our features section\n\nOur team will be happy to provide personalized assistance!";

        const lowerInput = inputValue.toLowerCase();
        if (lowerInput.includes('feature') || lowerInput.includes('what can')) {
            responseText = responses.features;
        } else if (lowerInput.includes('demo') || lowerInput.includes('schedule') || lowerInput.includes('meeting')) {
            responseText = responses.demo;
        } else if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('plan')) {
            responseText = responses.pricing;
        } else if (lowerInput.includes('industry') || lowerInput.includes('sector') || lowerInput.includes('healthcare') || lowerInput.includes('finance')) {
            responseText = responses.industries;
        } else if (lowerInput.includes('security') || lowerInput.includes('secure')) {
            responseText = "Security is our top priority! LetsSave offers:\n\n• AES-256 encryption\n• Top Secret classification levels\n• Password protection\n• Role-based access control (RBAC)\n• GDPR, SOC2, and HIPAA compliance\n• Audit trails and data residency\n\nYour documents are protected with bank-grade security.";
        } else if (lowerInput.includes('ai') || lowerInput.includes('gemini')) {
            responseText = "Our AI & OCR Hub is powered by Gemini Pro Vision:\n\n• Automated document summarization\n• Intelligent content extraction\n• Smart tagging and categorization\n• OCR for scanned documents\n• Natural language search\n\nAI makes your documents searchable and actionable!";
        }

        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: responseText,
            role: 'assistant',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage, assistantMessage]);
        setInputValue('');
        setShowQuickActions(false);
    };

    return (
        <div className="fixed bottom-5 right-5 z-[150] flex flex-col items-end">
            {isOpen && (
                <div className="mb-3 flex h-[540px] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                    {/* Header */}
                    <div className="flex shrink-0 items-center justify-between border-b border-slate-800 bg-slate-950 px-5 py-4 text-white">
                        <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600/20 text-teal-300 ring-1 ring-teal-500/30">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <div>
                                <h3 className="font-heading text-sm font-bold leading-tight">LetsSave Assistant</h3>
                                <p className="text-[11px] text-slate-400">DMS-Q1 v1.5.17 product guide</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                            aria-label="Close Chat"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${msg.role === 'assistant'
                                        ? 'bg-teal-700 text-white'
                                        : 'bg-slate-200 text-slate-700'
                                    }`}>
                                    {msg.role === 'assistant' ? <Sparkles className="h-3.5 w-3.5" /> : <span className="text-[10px] font-bold">You</span>}
                                </div>
                                <div className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 ${msg.role === 'user'
                                        ? 'rounded-br-sm bg-slate-900 text-white'
                                        : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800 shadow-2xs'
                                    }`}>
                                    <p className="whitespace-pre-wrap text-xs leading-relaxed sm:text-[13px]">{msg.text}</p>
                                    <p className={`mt-1.5 text-[10px] ${msg.role === 'user' ? 'text-slate-400' : 'text-slate-400'}`}>
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Actions */}
                    {showQuickActions && (
                        <div className="shrink-0 border-t border-slate-200 bg-slate-50 px-5 pb-3.5 pt-2.5">
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Quick actions</p>
                            <div className="grid grid-cols-2 gap-1.5">
                                {quickActions.map((action) => (
                                    <button
                                        key={action.value}
                                        onClick={() => handleQuickAction(action.value)}
                                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-left text-[11px] font-semibold text-slate-700 transition-colors hover:border-teal-400 hover:bg-teal-50 hover:text-teal-900"
                                    >
                                        {action.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Input */}
                    <form onSubmit={handleSend} className="flex shrink-0 gap-2 border-t border-slate-200 bg-white p-3.5">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask about DMS-Q1..."
                            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none transition-colors focus:border-teal-600 focus:bg-white focus:ring-2 focus:ring-teal-100"
                        />
                        <button
                            type="submit"
                            disabled={!inputValue.trim()}
                            className="rounded-xl bg-teal-700 p-2.5 text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                            aria-label="Send Message"
                        >
                            <Send className="h-4 w-4" />
                        </button>
                    </form>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative flex h-12 w-12 items-center justify-center rounded-full border border-teal-400/30 bg-slate-900 text-white shadow-lg transition-all hover:scale-105 hover:bg-teal-800"
                aria-label="Toggle Chat"
            >
                {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
                {!isOpen && (
                    <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-teal-400" />
                )}
            </button>
        </div>
    );
}
