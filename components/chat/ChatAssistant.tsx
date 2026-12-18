"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  X,
  Paperclip,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Send,
  Sparkles,
  ChevronDown,
  Smile,
  Mic,
} from "lucide-react";
import { SITE_NAME } from "@/lib/constants";
import { COMMON_QUESTIONS } from "@/lib/chatbot-knowledge";

type AttachedFileMeta = {
  name: string;
  size: number;
  type: string;
  file: File;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
  attachment?: { name: string; size: number; type: string };
  showEnquiryCard?: boolean;
  enquiryNote?: string;
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSION_REGEX = /\.(pdf|doc|docx|png|jpe?g|gif|webp|svg)$/i;

function isValidAttachment(file: File): { valid: boolean; error?: string } {
  const typeOk =
    file.type.startsWith("image/") ||
    ALLOWED_MIME_TYPES.has(file.type) ||
    ALLOWED_EXTENSION_REGEX.test(file.name);

  if (!typeOk) {
    return {
      valid: false,
      error: "Please attach a PDF, DOC, DOCX, or image file only.",
    };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: "File size must be 5 MB or less.",
    };
  }
  return { valid: true };
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/** Newly drawn friendly blue-and-white robot with headset SVG for the 70px launcher */
function LauncherRobotSvg() {
  return (
    <svg
      width="70"
      height="70"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-[70px] h-[70px]"
    >
      <defs>
        <clipPath id="techomax-robot-head-clip">
          <rect x="15" y="16" width="54" height="44" rx="22" />
        </clipPath>
      </defs>

      {/* Left & Right Antennas */}
      <rect x="20" y="11" width="5" height="14" rx="2.5" fill="#0B3B8C" />
      <rect x="59" y="11" width="5" height="14" rx="2.5" fill="#0B3B8C" />

      {/* Headset Earcups */}
      <rect x="9" y="29" width="12" height="22" rx="6" fill="#4D8CF7" />
      <rect x="63" y="29" width="12" height="22" rx="6" fill="#5A67E8" />

      {/* Main White Robot Head with Subtle Right-Half Shading */}
      <g clipPath="url(#techomax-robot-head-clip)">
        <rect x="15" y="16" width="54" height="44" rx="22" fill="#FFFFFF" />
        <rect x="42" y="16" width="27" height="44" fill="#E3ECF9" />
      </g>

      {/* Outer Visor Bezel */}
      <rect x="22" y="27" width="40" height="24" rx="12" fill="#CDDDF2" />

      {/* Inner Dark Navy Visor Screen */}
      <rect x="25.5" y="30.5" width="33" height="17" rx="8.5" fill="#0B357A" />

      {/* Friendly Glowing Blue Eyes */}
      <rect x="31.5" y="35.5" width="6.5" height="7" rx="3.25" fill="#4D8DF7" />
      <rect x="46" y="35.5" width="6.5" height="7" rx="3.25" fill="#637AEF" />

      {/* Curved Headset Boom Mic & Tip */}
      <path
        d="M69 47V54C69 61.5 62.5 66.5 54.5 66.5H45.5"
        stroke="#0B3B8C"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect x="37" y="62.5" width="12" height="8" rx="4" fill="#0B3B8C" />
    </svg>
  );
}

/** Crisp solid white robot silhouette SVG for header circle & bot message avatars */
function MiniRobotAvatarSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="11" y="2" width="2" height="3.5" rx="1" fill="currentColor" />
      <circle cx="12" cy="2" r="1.4" fill="currentColor" />
      <rect x="2.5" y="10.5" width="2.2" height="5" rx="1.1" fill="currentColor" />
      <rect x="19.3" y="10.5" width="2.2" height="5" rx="1.1" fill="currentColor" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.5 5.5H15.5C17.433 5.5 19 7.067 19 9V16.5C19 18.433 17.433 20 15.5 20H8.5C6.567 20 5 18.433 5 16.5V9C5 7.067 6.567 5.5 8.5 5.5ZM9.25 10.5C8.56 10.5 8 11.06 8 11.75C8 12.44 8.56 13 9.25 13C9.94 13 10.5 12.44 10.5 11.75C10.5 11.06 9.94 10.5 9.25 10.5ZM14.75 10.5C14.06 10.5 13.5 11.06 13.5 11.75C13.5 12.44 14.06 13 14.75 13C15.44 13 16 12.44 16 11.75C16 11.06 15.44 10.5 14.75 10.5ZM9.2 15.2C8.758 15.2 8.4 15.558 8.4 16C8.4 16.442 8.758 16.8 9.2 16.8H14.8C15.242 16.8 15.6 16.442 15.6 16C15.6 15.558 15.242 15.2 14.8 15.2H9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Solid user silhouette SVG matching grey user avatar */
function UserAvatarSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M5.5 19.5C5.5 16.462 8.41 14 12 14C15.59 14 18.5 16.462 18.5 19.5V20.5H5.5V19.5Z" />
    </svg>
  );
}

/** Solid paper-plane send icon */
function SolidSendSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.426 2.574a1.25 1.25 0 0 0-1.28-.301L2.883 8.27a1.25 1.25 0 0 0-.117 2.313l6.87 3.233 3.233 6.87a1.25 1.25 0 0 0 2.313-.117l5.997-17.263a1.25 1.25 0 0 0-.301-1.28Z" />
    </svg>
  );
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: `👋 Hi there! I'm Tomo, your friendly ${SITE_NAME} assistant. How can I help you today?`,
};

export default function ChatAssistant() {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [showCommonQuestions, setShowCommonQuestions] = useState(true);
  const [showWelcomePop, setShowWelcomePop] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Attachment & team enquiry state
  const [pendingAttachment, setPendingAttachment] = useState<AttachedFileMeta | null>(null);
  const [lastAttachmentFile, setLastAttachmentFile] = useState<AttachedFileMeta | null>(null);
  const [fileError, setFileError] = useState("");

  // Inline quick-enquiry state (for sending attached file + enquiry to /api/contact)
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [enquiryFeedback, setEnquiryFeedback] = useState("");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isOpenRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || isOpen) return;
    const timer = window.setTimeout(() => setShowWelcomePop(true), 1400);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const startVoiceInput = useCallback(() => {
    const speechWindow = window as typeof window & {
      SpeechRecognition?: new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        start: () => void;
        stop: () => void;
        onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
        onend: (() => void) | null;
        onerror: (() => void) | null;
      };
      webkitSpeechRecognition?: new () => {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        start: () => void;
        stop: () => void;
        onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
        onend: (() => void) | null;
        onerror: (() => void) | null;
      };
    };
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setInputValue((current) => `${current}${current ? " " : ""}[Voice input is not supported in this browser]`);
      return;
    }
    const recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) setInputValue((current) => `${current}${current ? " " : ""}${transcript}`);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    setIsListening(true);
    recognition.start();
  }, []);

  const resetChatState = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setMessages([INITIAL_MESSAGE]);
    setInputValue("");
    setIsTyping(false);
    setShowCommonQuestions(true);
    setPendingAttachment(null);
    setLastAttachmentFile(null);
    setFileError("");
    setEnquiryName("");
    setEnquiryEmail("");
    setEnquiryStatus("idle");
    setEnquiryFeedback("");
  }, []);

  const openChat = useCallback(() => {
    isOpenRef.current = true;
    setShowWelcomePop(false);
    resetChatState();
    setIsOpen(true);
  }, [resetChatState]);

  const closeChat = useCallback(() => {
    isOpenRef.current = false;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsTyping(false);
    setIsOpen(false);
  }, []);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Auto-scroll to the newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  }, [messages, isTyping, enquiryStatus, shouldReduceMotion]);

  // Lock body scroll & handle Escape key when popup is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 180);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeChat]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const check = isValidAttachment(file);
    if (!check.valid) {
      setFileError(check.error || "Invalid attachment.");
      return;
    }

    setFileError("");
    setPendingAttachment({
      name: file.name,
      size: file.size,
      type: file.type,
      file,
    });
  };

  const submitEnquiryToTeam = async (
    name: string,
    email: string,
    note: string,
    attachment: AttachedFileMeta | null
  ) => {
    setEnquiryStatus("sending");
    setEnquiryFeedback("");

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("service", "Chatbot Enquiry");
      formData.append("source", "chatbot");
      formData.append("message", note.trim() || "Project inquiry with attached document.");
      if (attachment) {
        formData.append("attachment", attachment.file, attachment.name);
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Unable to send enquiry to our team.");
      }

      setEnquiryStatus("sent");
      setEnquiryFeedback(data.message);
      setLastAttachmentFile(null);
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-enquiry-ok`,
          role: "assistant",
          content: data.message,
        },
      ]);
    } catch (err: unknown) {
      setEnquiryStatus("error");
      setEnquiryFeedback(
        err instanceof Error ? err.message : "Failed to send enquiry. Please try again."
      );
    }
  };

  const handleSendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    const attachmentToSend = pendingAttachment;

    if (!trimmed && !attachmentToSend) return;

    const userContent =
      trimmed ||
      (attachmentToSend ? `Attached file: ${attachmentToSend.name}` : "");

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userContent,
      attachment: attachmentToSend
        ? {
            name: attachmentToSend.name,
            size: attachmentToSend.size,
            type: attachmentToSend.type,
          }
        : undefined,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputValue("");
    setFileError("");
    setShowCommonQuestions(false);

    if (attachmentToSend) {
      setPendingAttachment(null);
      setLastAttachmentFile(attachmentToSend);
      setEnquiryStatus("idle");
      setEnquiryFeedback("");

      // If user already supplied contact info earlier, submit directly; otherwise show quick inline attach-to-enquiry card
      if (enquiryName.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiryEmail.trim())) {
        await submitEnquiryToTeam(enquiryName, enquiryEmail, userContent, attachmentToSend);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-attach`,
            role: "assistant",
            content: `I've attached **${attachmentToSend.name}** (${formatFileSize(
              attachmentToSend.size
            )}). Enter your name and work email below so I can send this enquiry and file directly to our engineering team.`,
            showEnquiryCard: true,
            enquiryNote: userContent,
          },
        ]);
      }
      return;
    }

    setIsTyping(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        let errorMessage = "Failed to fetch response";
        if (errorText) {
          try {
            const errorData = JSON.parse(errorText);
            errorMessage = errorData.error || errorMessage;
          } catch {
            errorMessage = errorText;
          }
        }
        throw new Error(errorMessage);
      }

      setIsTyping(false);

      const aiMsgId = (Date.now() + 1).toString();
      setMessages((prev) => [...prev, { id: aiMsgId, role: "assistant", content: "" }]);

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let streamedContent = "";

      if (reader) {
        while (!done) {
          if (controller.signal.aborted) break;
          const { value, done: doneReading } = await reader.read();
          done = doneReading;
          if (controller.signal.aborted) break;
          if (value) {
            streamedContent += decoder.decode(value, { stream: true });
            setMessages((prev) => prev.map((msg) =>
              msg.id === aiMsgId ? { ...msg, content: streamedContent } : msg
            ));
          }
        }
        streamedContent += decoder.decode();
      }

      if (!streamedContent.trim()) {
        streamedContent = "Sorry, I received an empty response. Please try again.";
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMsgId
              ? { ...msg, content: streamedContent, isError: true }
              : msg
          )
        );
      } else {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMsgId ? { ...msg, content: streamedContent } : msg
          )
        );
      }
    } catch (error: unknown) {
      setIsTyping(false);
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      const message =
        error instanceof Error ? error.message : "Something went wrong.";
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `Sorry, I ran into an issue: ${message} You can also reach our team directly at info@techomaxsolution.com.`,
          isError: true,
        },
      ]);
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && showWelcomePop && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="fixed bottom-28 right-5 z-[109] w-[min(340px,calc(100vw-40px))] sm:right-6"
          >
            <div className="relative rounded-[24px] border border-slate-200 bg-white p-4 pr-11 shadow-[0_18px_55px_rgba(15,23,42,.18)]">
              <button
                type="button"
                onClick={() => setShowWelcomePop(false)}
                aria-label="Dismiss welcome message"
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] text-white">
                  <MiniRobotAvatarSvg className="h-5 w-5" />
                </div>
                <button type="button" onClick={openChat} className="text-left">
                  <p className="text-sm font-bold text-slate-800">Hi there! 👋</p>
                  <p className="mt-1 text-[13px] leading-5 text-slate-600">
                    You&apos;re speaking with Tomo, your friendly Techomax assistant. How can I help?
                  </p>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Friendly Robot Launcher (Bottom Right, ~70px) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[110]"
          >
            <motion.button
              type="button"
              onClick={openChat}
              animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
              }
              whileHover={shouldReduceMotion ? undefined : { scale: 1.07 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              aria-label={`Open ${SITE_NAME} AI Assistant`}
              className="w-[70px] h-[70px] flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
            >
              <LauncherRobotSvg />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Chat Popup */}
      <AnimatePresence
        onExitComplete={() => {
          if (!isOpenRef.current) resetChatState();
        }}
      >
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] flex items-end justify-end pointer-events-none sm:p-5"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeChat();
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${SITE_NAME} AI Assistant`}
          >
            {/* Outer brand frame */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 64 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 64 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: "min(390px, 100vw)" }}
              className="pointer-events-auto relative flex h-[100dvh] shrink-0 flex-col overflow-hidden rounded-t-[28px] bg-white shadow-[0_24px_80px_rgba(15,23,42,.32)] sm:h-[min(680px,calc(100dvh-40px))] sm:rounded-[28px]"
            >
              {/* Close control */}
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat assistant"
                className="absolute right-5 top-5 z-30 flex h-9 w-9 items-center justify-center rounded-full text-white transition-all hover:rotate-90 hover:bg-white/15 cursor-pointer"
              >
                <X className="h-5 w-5 stroke-[2]" />
              </button>

              <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
                {/* Header */}
                <div className="relative shrink-0 overflow-hidden bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] px-6 pb-5 pt-6 pr-16">
                  <h3 className="font-heading text-[17px] font-bold text-white">Tomo · Techomax Assistant</h3>
                  <p className="mt-1 max-w-[275px] text-[12.5px] leading-snug text-blue-100">
                    Quick answers, contact options, and support guidance.
                  </p>
                </div>

                {/* Messages Area */}
                <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto bg-[#F8FAFC] px-5 py-5">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-2.5 ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {msg.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                          <MiniRobotAvatarSvg className="w-4 h-4" />
                        </div>
                      )}

                      <div
                        className={`max-w-[82%] sm:max-w-[74%] rounded-2xl px-4 py-3 text-[13.5px] sm:text-[14.5px] leading-relaxed ${
                          msg.isError
                            ? "bg-red-50 text-red-800 border border-red-300 rounded-tl-sm shadow-sm"
                            : msg.role === "user"
                              ? "bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] text-white rounded-tr-sm shadow-sm"
                              : "bg-white text-slate-700 border border-slate-200 rounded-tl-sm px-4 shadow-sm"
                        }`}
                      >
                        <div className="break-words">
                          {msg.content.split("\n").map((line, i, arr) => (
                            <React.Fragment key={i}>
                              {line.includes("**") ? (
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: line.replace(
                                      /\*\*(.*?)\*\*/g,
                                      "<strong>$1</strong>"
                                    ),
                                  }}
                                />
                              ) : (
                                line
                              )}
                              {i !== arr.length - 1 && <br />}
                            </React.Fragment>
                          ))}
                        </div>

                        {msg.attachment && (
                          <div
                            className={`mt-2 inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                              msg.role === "user"
                                ? "bg-white/15 text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {msg.attachment.type.startsWith("image/") ? (
                              <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span className="truncate max-w-[180px]">
                              {msg.attachment.name}
                            </span>
                            <span className="opacity-75 shrink-0">
                              ({formatFileSize(msg.attachment.size)})
                            </span>
                          </div>
                        )}

                        {/* Inline Team Enquiry Form when an attachment is added */}
                        {msg.showEnquiryCard && lastAttachmentFile && (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              submitEnquiryToTeam(
                                enquiryName,
                                enquiryEmail,
                                msg.enquiryNote || msg.content,
                                lastAttachmentFile
                              );
                            }}
                            className="mt-3 pt-3 border-t border-slate-100 space-y-2.5"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                required
                                value={enquiryName}
                                onChange={(e) => setEnquiryName(e.target.value)}
                                placeholder="Your Name *"
                                aria-label="Your Name"
                                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] outline-none"
                              />
                              <input
                                type="email"
                                required
                                value={enquiryEmail}
                                onChange={(e) => setEnquiryEmail(e.target.value)}
                                placeholder="Work Email *"
                                aria-label="Work Email"
                                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] outline-none"
                              />
                            </div>
                            {enquiryStatus === "error" && (
                              <p className="flex items-center gap-1.5 text-xs text-red-600">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{enquiryFeedback}</span>
                              </p>
                            )}
                            {enquiryStatus === "sent" ? (
                              <p className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>Sent to our team!</span>
                              </p>
                            ) : (
                              <button
                                type="submit"
                                disabled={enquiryStatus === "sending"}
                                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] text-white text-xs font-semibold px-4 py-2 shadow-sm hover:opacity-95 disabled:opacity-60 cursor-pointer"
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>
                                  {enquiryStatus === "sending"
                                    ? "Sending..."
                                    : "Send Attachment to Team"}
                                </span>
                              </button>
                            )}
                          </form>
                        )}
                      </div>

                      {msg.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-[#64748B] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                          <UserAvatarSvg className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-start gap-2.5 justify-start">
                      <div className="w-8 h-8 rounded-full bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                        <MiniRobotAvatarSvg className="w-4 h-4" />
                      </div>
                      <div className="bg-white border border-slate-200/90 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                        <motion.span
                          className="w-2 h-2 bg-[#2563EB] rounded-full"
                          animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        />
                        <motion.span
                          className="w-2 h-2 bg-[#1D4ED8] rounded-full"
                          animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                        />
                        <motion.span
                          className="w-2 h-2 bg-[#60A5FA] rounded-full"
                          animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Common Questions */}
                  <div className="pt-1">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <button
                        type="button"
                        onClick={() => setShowCommonQuestions((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500 hover:text-[#123B8F] transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Common Questions</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            showCommonQuestions ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {showCommonQuestions && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-wrap gap-2 pb-1">
                            {COMMON_QUESTIONS.map((question) => (
                              <button
                                key={question}
                                type="button"
                                disabled={isTyping}
                                onClick={() => handleSendMessage(question)}
                                className="text-left text-[12.5px] sm:text-[13px] font-medium text-slate-700 bg-white hover:bg-blue-50 hover:text-[#123B8F] border border-slate-200 hover:border-blue-300 rounded-full px-3.5 py-1.5 transition-all duration-200 cursor-pointer disabled:opacity-50"
                              >
                                {question}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div ref={messagesEndRef} />
                </div>

                {/* Input & Footer */}
                <div className="px-4 sm:px-6 pt-3 pb-3.5 bg-white border-t border-slate-100 shrink-0">
                  {fileError && (
                    <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                      <div className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fileError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setFileError("")}
                        aria-label="Dismiss attachment error"
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {pendingAttachment && (
                    <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs text-slate-700">
                      {pendingAttachment.type.startsWith("image/") ? (
                        <ImageIcon className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                      ) : (
                        <FileText className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                      )}
                      <span className="truncate max-w-[200px] font-medium">
                        {pendingAttachment.name}
                      </span>
                      <span className="text-slate-400">
                        ({formatFileSize(pendingAttachment.size)})
                      </span>
                      <button
                        type="button"
                        onClick={() => setPendingAttachment(null)}
                        aria-label="Remove attached file"
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {showEmojiPicker && (
                    <div className="mb-2 grid grid-cols-8 gap-0.5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
                      {["👋", "😊", "👍", "🙌", "💡", "🤖", "🚀", "✨"].map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => {
                            setInputValue((current) => `${current}${emoji}`);
                            setShowEmojiPicker(false);
                            inputRef.current?.focus();
                          }}
                          className="flex h-8 min-w-0 items-center justify-center rounded-lg text-[17px] hover:bg-blue-50"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex min-w-0 flex-1 items-center gap-0.5 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                      <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your message here..."
                        aria-label="Type your message"
                        className="min-w-0 flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-800 py-2 placeholder:text-slate-400"
                      />

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx,image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        aria-label="Attach PDF, DOC, DOCX, or image up to 5 MB"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        title="Attach PDF, DOC, DOCX or image (max 5 MB)"
                        aria-label="Attach file"
                        className="p-1 text-slate-400 hover:text-[#2563EB] transition-colors cursor-pointer shrink-0"
                      >
                        <Paperclip className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowEmojiPicker((current) => !current)}
                        title="Add emoji"
                        aria-label="Add emoji"
                        className="p-1 text-slate-400 hover:text-[#2563EB] transition-colors cursor-pointer shrink-0"
                      >
                        <Smile className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                      </button>

                      <button
                        type="button"
                        onClick={startVoiceInput}
                        title="Voice input"
                        aria-label="Start voice input"
                        className={`p-1 transition-colors cursor-pointer shrink-0 ${isListening ? "text-red-500" : "text-slate-400 hover:text-[#2563EB]"}`}
                      >
                        <Mic className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSendMessage(inputValue)}
                      disabled={(!inputValue.trim() && !pendingAttachment) || isTyping}
                      aria-label="Send message"
                      className="h-11 w-11 rounded-full bg-[linear-gradient(135deg,#123B8F_0%,#2563EB_100%)] text-white flex items-center justify-center shadow-md hover:opacity-95 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
                    >
                      <Send className="h-5 w-5 stroke-[2.2]" />
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 text-center mt-2.5 leading-tight">
                    Press Enter to send • AI responses may not be 100% accurate
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
