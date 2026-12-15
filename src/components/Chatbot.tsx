"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
    getChatbotResponseAction,
    ChatbotActionResponse,
} from "@/app/_actions/chatbot";

interface Message {
    id: number;
    text: string;
    isBot: boolean;
    timestamp: Date;
}

export default function Chatbot() {
    const [inputMessage, setInputMessage] = useState("");
    const [open, setOpen] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [showQuickResponses, setShowQuickResponses] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messageInputRef = useRef<HTMLInputElement>(null);
    const chatToggleButtonRef = useRef<HTMLButtonElement>(null);
    const [conversationId, setConversationId] = useState<string | null>(null);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "Hello, welcome to SJSFI! How can I help you today?",
            isBot: true,
            timestamp: new Date(),
        },
    ]);

    const quickResponses = [
        "Admission Requirements",
        "School Programs",
        "Contact Information",
        "Enrollment Process",
    ];

    const formatMessage = (text: string) => {
        // Split text by lines for better processing
        const lines = text.split("\n");

        return lines.map((line, lineIndex) => {
            // Process bold text (**text**)
            const parts = line.split(/(\*\*.*?\*\*)/);

            return (
                <span key={lineIndex}>
                    {parts.map((part, partIndex) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                            // Remove ** and make bold
                            const boldText = part.slice(2, -2);
                            return (
                                <strong key={partIndex} className="font-semibold">
                                    {boldText}
                                </strong>
                            );
                        }
                        return part;
                    })}
                    {lineIndex < lines.length - 1 && <br />}
                </span>
            );
        });
    };

    // Scroll to bottom function
    const scrollToBottom = () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        messagesEndRef.current?.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    }; // Auto-scroll when messages change or chatbot opens
    useEffect(() => {
        if (open) {
            scrollToBottom();
        }
    }, [open, messages, isTyping]);

    useEffect(() => {
        if (open) {
            messageInputRef.current?.focus();
        }
    }, [open]);

    const closeChat = () => {
        setOpen(false);
        chatToggleButtonRef.current?.focus();
    };

    const handleSendMessage = async () => {
        if (inputMessage.trim() === "" || isTyping) return;

        const userMessageText = inputMessage;
        const newMessage: Message = {
            id: messages.length + 1,
            text: userMessageText,
            isBot: false,
            timestamp: new Date(),
        };

        setMessages((previousMessages) => [...previousMessages, newMessage]);
        setInputMessage("");
        setShowQuickResponses(false);
        setIsTyping(true);

        try {
            // Use the chatbot server action to get response
            const response: ChatbotActionResponse = await getChatbotResponseAction(
                userMessageText,
                undefined, // Change from '' to null, or pass a proper config object
                conversationId || undefined // This will be null for first message, then contain the ID for subsequent messages
            );

            const botResponse: Message = {
                id: messages.length + 2,
                text: response.success ? response.message : response.message, // Use error message if failed
                isBot: true,
                timestamp: new Date(),
            };

            // Store the conversation ID from the response for future messages
            if (response.conversationId) {
                setConversationId(response.conversationId);
            }

            setMessages((prev) => [...prev, botResponse]);
        } catch (error) {
            console.error("Chatbot request failed:", error);
            const errorResponse: Message = {
                id: messages.length + 2,
                text: "I'm sorry, I'm experiencing technical difficulties. Please contact our office directly at (02) 8-693-5661.",
                isBot: true,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorResponse]);
        } finally {
            setIsTyping(false);
        }
    };
    const handleQuickResponse = (response: string) => {
        setInputMessage(response);
        messageInputRef.current?.focus();
    };

    return (
        <div className="fixed bottom-5 right-5 z-[9999]">
            {/* Chat Window */}
            {open && (
                <div
                    id="sjsfi-chat-window"
                    role="region"
                    aria-labelledby="sjsfi-chat-title"
                    className="absolute bottom-16 right-0 mb-2 flex h-[min(38rem,75dvh)] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-950/20"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between bg-[#800000] px-4 py-3 text-white">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center">
                                <Image
                                    src="/assets/school-logo.webp"
                                    alt="SJSFI Logo"
                                    width={40}
                                    height={40}
                                    className="rounded-full"
                                />
                            </div>
                            <div>
                                <h2 id="sjsfi-chat-title" className="font-semibold text-base">
                                    SJSFI Assistant
                                </h2>
                                <p className="mt-0.5 text-xs text-white/75">
                                    Here to help with school inquiries
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={closeChat}
                            aria-label="Close SJSFI Assistant"
                            className="rounded-full bg-white/10 p-2 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD700]"
                        >
                            <svg
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-x-icon lucide-x"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </button>
                    </div>
                    <div
                        role="log"
                        aria-live="polite"
                        aria-relevant="additions"
                        className="flex-1 space-y-4 overflow-y-auto bg-stone-50 p-4"
                    >
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex items-end gap-2 ${
                                    message.isBot ? "justify-start" : "justify-end"
                                }`}
                            >
                                {/* Avatar */}
                                {message.isBot && (
                                    <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-stone-200">
                                        <Image
                                            src="/assets/school-logo.webp"
                                            alt="SJSFI Bot"
                                            width={32}
                                            height={32}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                )}
                                {/* Message Bubble */}
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                                        message.isBot
                                            ? "mb-1 rounded-bl-sm bg-white text-stone-800 shadow-sm"
                                            : "rounded-br-sm bg-[#800000] text-white shadow-sm"
                                    }`}
                                >
                                    {message.isBot ? formatMessage(message.text) : message.text}
                                </div>
                            </div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <div
                                role="status"
                                aria-label="SJSFI Assistant is typing"
                                className="flex items-end gap-2"
                            >
                                {/* Bot Avatar */}
                                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-stone-200">
                                    <Image
                                        src="/assets/school-logo.webp"
                                        alt="SJSFI Bot"
                                        width={32}
                                        height={32}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                {/* Typing Animation */}
                                <div className="rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-stone-800 shadow-sm">
                                    <div className="flex items-center space-x-1">
                                        <div className="typing-indicator">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Invisible div to scroll to */}
                        <div ref={messagesEndRef} />
                    </div>
                    {showQuickResponses && (
                        <div className="bg-white px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                                {quickResponses.map((response, index) => (
                                    <button
                                        type="button"
                                        key={index}
                                        onClick={() => handleQuickResponse(response)}
                                        className="min-h-10 rounded-full bg-stone-100 px-3 py-2 text-sm text-stone-700 transition-colors hover:bg-[#800000]/10 hover:text-[#800000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000]"
                                    >
                                        {response}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    <div className="bg-white px-3 pb-3 pt-2">
                        <form
                            className="flex items-center gap-2"
                            onSubmit={(event) => {
                                event.preventDefault();
                                void handleSendMessage();
                            }}
                        >
                            <label className="sr-only" htmlFor="sjsfi-chat-message">
                                Message SJSFI Assistant
                            </label>
                            <input
                                ref={messageInputRef}
                                id="sjsfi-chat-message"
                                name="message"
                                type="text"
                                value={inputMessage}
                                onChange={(e) => setInputMessage(e.target.value)}
                                autoComplete="off"
                                placeholder="Type your message…"
                                className="min-h-11 min-w-0 flex-1 rounded-full border border-transparent bg-stone-100 px-4 py-2 text-base text-stone-900 placeholder:text-stone-500 focus:border-[#800000]/20 focus:outline-none focus:ring-2 focus:ring-[#800000]/30 sm:text-sm"
                            />
                            <button
                                type="submit"
                                aria-label="Send message"
                                disabled={inputMessage.trim() === "" || isTyping}
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#800000] text-white transition-colors hover:bg-[#650000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800000] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <svg
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-send-icon lucide-send sm:w-6 sm:h-6"
                                >
                                    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                                    <path d="m21.854 2.147-10.94 10.939" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                ref={chatToggleButtonRef}
                type="button"
                onClick={() => {
                    if (open) {
                        closeChat();
                    } else {
                        setOpen(true);
                    }
                }}
                aria-label={open ? "Close chat assistant" : "Open chat assistant"}
                aria-expanded={open}
                aria-controls="sjsfi-chat-window"
                className={`rounded-full bg-[#800000] p-4 text-white shadow-lg shadow-black/20 transition-[transform,box-shadow,background-color] duration-300 hover:scale-105 hover:bg-[#650000] hover:shadow-xl ${open ? "rotate-180" : ""
                    }`}
            >
                {open ? (
                    <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                ) : (
                    <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                            clipRule="evenodd"
                        />
                    </svg>
                )}
            </button>
        </div>
    );
}
