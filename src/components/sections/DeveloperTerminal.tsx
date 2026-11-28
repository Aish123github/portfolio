"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Terminal as TerminalIcon } from "lucide-react";
import {
  ABOUT_DATA,
  HERO_DATA,
  PORTFOLIO_PROJECTS_SUMMARY,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface DeveloperTerminalProps {
  onOpenContact: () => void;
}

type TerminalLineKind =
  | "command"
  | "text"
  | "accent"
  | "error"
  | "help"
  | "skills"
  | "projects"
  | "github"
  | "contact";

interface TerminalEntry {
  id: number;
  kind: TerminalLineKind;
  command?: string;
  lines?: string[];
}

const AVAILABLE_COMMANDS = [
  { cmd: "help", desc: "Lists available commands" },
  { cmd: "about", desc: "Displays my introduction" },
  { cmd: "skills", desc: "Displays my skills" },
  { cmd: "projects", desc: "Displays my projects" },
  { cmd: "github", desc: "Opens my GitHub profile" },
  { cmd: "contact", desc: "Displays contact information" },
  { cmd: "clear", desc: "Clears the terminal" },
] as const;

const QUICK_COMMANDS = AVAILABLE_COMMANDS.map((c) => c.cmd);

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 0,
    kind: "accent",
    lines: [
      `Welcome to ${SITE_CONFIG.name}'s interactive portfolio terminal.`,
      "Type 'help' to list available commands, or tap a command below.",
    ],
  },
];

function TerminalPrompt() {
  return (
    <span className="shrink-0 select-none">
      <span className="text-emerald-400">aastha@portfolio</span>
      <span className="text-[#96939F]">:</span>
      <span className="text-sky-300">~</span>
      <span className="text-[#B7A9D6]">$</span>
    </span>
  );
}

export default function DeveloperTerminal({
  onOpenContact,
}: DeveloperTerminalProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isFocused, setIsFocused] = useState(false);

  const nextIdRef = useRef(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setCommandHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);
    setInput("");

    if (normalized === "clear") {
      setEntries([]);
      return;
    }

    const commandEntry: TerminalEntry = {
      id: nextIdRef.current++,
      kind: "command",
      command: trimmed,
    };

    let outputEntry: TerminalEntry;

    switch (normalized) {
      case "help":
        outputEntry = { id: nextIdRef.current++, kind: "help" };
        break;
      case "about":
        outputEntry = {
          id: nextIdRef.current++,
          kind: "text",
          lines: [
            `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
            HERO_DATA.intro,
            ABOUT_DATA.paragraphs[0],
          ],
        };
        break;
      case "skills":
        outputEntry = { id: nextIdRef.current++, kind: "skills" };
        break;
      case "projects":
        outputEntry = { id: nextIdRef.current++, kind: "projects" };
        break;
      case "github":
        window.open(SITE_CONFIG.githubUrl, "_blank", "noopener,noreferrer");
        outputEntry = { id: nextIdRef.current++, kind: "github" };
        break;
      case "contact":
        outputEntry = { id: nextIdRef.current++, kind: "contact" };
        break;
      default:
        outputEntry = {
          id: nextIdRef.current++,
          kind: "error",
          lines: [
            `Command not found: '${trimmed}'. Type 'help' to see available commands.`,
          ],
        };
        break;
    }

    setEntries((prev) => [...prev, commandEntry, outputEntry]);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, commandHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(commandHistory[nextIdx]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    } else if (event.key === "Tab") {
      const current = input.trim().toLowerCase();
      if (!current) return;
      const matches = QUICK_COMMANDS.filter((cmd) => cmd.startsWith(current));
      if (matches.length === 1) {
        event.preventDefault();
        setInput(matches[0]);
      }
    }
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
          Interactive Shell
        </p>
        <h2
          id="terminal-heading"
          className="mt-1.5 text-2xl font-bold tracking-tight text-[#E8E6ED] sm:text-3xl"
        >
          Developer Terminal
        </h2>
        <p className="mt-2 text-sm text-[#96939F] sm:text-base">
          Explore my portfolio using keyboard commands in a safe, interactive
          terminal.
        </p>
      </motion.div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.06 }}
        className="mt-8 overflow-hidden rounded-2xl border border-[#B7A9D6]/18 bg-[#121217] shadow-2xl shadow-black/40"
      >
        {/* Minimal Window Title Bar */}
        <div className="flex items-center justify-between border-b border-[#B7A9D6]/12 bg-[#25242E] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#E8E6ED]/85">
            <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" />
            <span>aastha@portfolio:~</span>
          </div>
          <span className="w-10" aria-hidden="true" />
        </div>

        {/* Output + Interactive Prompt */}
        <div
          ref={scrollContainerRef}
          onClick={() => inputRef.current?.focus()}
          className="h-88 cursor-text overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:h-96 sm:p-6 sm:text-sm"
        >
          <div className="space-y-3">
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
              >
                {entry.kind === "command" && (
                  <div className="flex flex-wrap items-center gap-2">
                    <TerminalPrompt />
                    <span className="text-[#E8E6ED]">{entry.command}</span>
                  </div>
                )}

                {entry.kind === "accent" && (
                  <div className="space-y-1">
                    <p className="text-[#D2C8E5]">{entry.lines?.[0]}</p>
                    <p className="text-[#96939F]">
                      Type{" "}
                      <span className="text-amber-300">&apos;help&apos;</span>{" "}
                      to list available commands, or tap a command below.
                    </p>
                  </div>
                )}

                {entry.kind === "text" && (
                  <div className="space-y-1.5 pl-0 text-[#96939F] sm:pl-2">
                    {entry.lines?.map((line, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? "font-semibold text-emerald-300"
                            : "text-[#E8E6ED]/80"
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                )}

                {entry.kind === "error" && (
                  <div className="pl-0 text-rose-300/90 sm:pl-2">
                    {entry.lines?.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                )}

                {entry.kind === "help" && (
                  <div className="space-y-1 pl-0 sm:pl-2">
                    <p className="mb-1.5 font-semibold text-sky-300">
                      Available commands:
                    </p>
                    {AVAILABLE_COMMANDS.map((item) => (
                      <div
                        key={item.cmd}
                        className="flex flex-col gap-0.5 sm:flex-row sm:gap-4"
                      >
                        <span className="w-24 shrink-0 text-amber-300">
                          {item.cmd}
                        </span>
                        <span className="text-[#96939F]">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                )}

                {entry.kind === "skills" && (
                  <div className="space-y-2 pl-0 sm:pl-2">
                    {SKILL_CATEGORIES.map((category) => (
                      <div key={category.title}>
                        <span className="text-sky-300">
                          {category.title}:{" "}
                        </span>
                        <span className="text-emerald-200/85">
                          {category.items.map((item) => item.name).join(", ")}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {entry.kind === "projects" && (
                  <div className="space-y-2.5 pl-0 sm:pl-2">
                    {PORTFOLIO_PROJECTS_SUMMARY.map((project, idx) => (
                      <div key={project.title}>
                        <p className="font-semibold text-amber-300">
                          {idx + 1}. {project.title}
                        </p>
                        <p className="text-[#96939F]">
                          {project.summary}{" "}
                          <span className="text-sky-300/90">
                            [{project.tech.join(" · ")}]
                          </span>
                        </p>
                      </div>
                    ))}
                    <div className="pt-1">
                      <Link
                        href="/projects"
                        onClick={(e) => e.stopPropagation()}
                        className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
                      >
                        → Open /projects page
                      </Link>
                    </div>
                  </div>
                )}

                {entry.kind === "github" && (
                  <div className="space-y-1 pl-0 text-[#96939F] sm:pl-2">
                    <p>
                      Opening GitHub profile for{" "}
                      <span className="text-emerald-300">
                        @{SITE_CONFIG.githubUsername}
                      </span>
                      ...
                    </p>
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-block text-sky-300 underline underline-offset-4 hover:text-sky-200"
                    >
                      {SITE_CONFIG.githubUrl}
                    </a>
                  </div>
                )}

                {entry.kind === "contact" && (
                  <div className="space-y-2 pl-0 text-[#96939F] sm:pl-2">
                    <p className="font-semibold text-emerald-300">
                      Reach out to {SITE_CONFIG.name}:
                    </p>
                    <p>
                      Email:{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-sky-300 underline underline-offset-4 hover:text-sky-200"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenContact();
                      }}
                      className="cursor-pointer rounded-lg border border-[#B7A9D6]/30 bg-[#25242E] px-3 py-1 text-xs text-[#D2C8E5] transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                    >
                      Open Drop Me a Message Modal
                    </button>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Active Command Input Line */}
          <form
            onSubmit={handleSubmit}
            className="mt-3 flex items-center gap-2"
          >
            <label htmlFor="terminal-input" className="shrink-0">
              <TerminalPrompt />
            </label>
            <div className="relative flex flex-1 items-center">
              <input
                id="terminal-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="type a command (e.g. help)"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-label="Terminal command input"
                className="w-full bg-transparent text-[#E8E6ED] caret-emerald-400 placeholder-[#96939F]/45 focus:outline-none"
              />
              {!isFocused && input.length === 0 && !prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                  className="pointer-events-none ml-1 inline-block h-4 w-2 bg-emerald-400/80"
                />
              )}
            </div>
          </form>
        </div>

        {/* Quick Command Pills for Touch & Discovery */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#B7A9D6]/12 bg-[#1A1922] px-4 py-2.5">
          <span className="font-mono text-[11px] text-[#96939F]">
            Quick run:
          </span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="cursor-pointer rounded-md border border-[#B7A9D6]/18 bg-[#25242E] px-2.5 py-1 font-mono text-[11px] text-amber-200/90 transition-colors hover:border-emerald-400/45 hover:text-emerald-300"
            >
              {cmd}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
