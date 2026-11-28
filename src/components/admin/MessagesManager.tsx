"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MailOpen,
  Trash2,
} from "lucide-react";

export interface AdminMessageItem {
  id: string;
  name: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface MessagesManagerProps {
  initialMessages: AdminMessageItem[];
}

type FilterTab = "all" | "unread" | "read";

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function MessagesManager({
  initialMessages,
}: MessagesManagerProps) {
  const router = useRouter();
  const [messages, setMessages] = useState<AdminMessageItem[]>(initialMessages);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    initialMessages[0]?.id ?? null
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const counts = useMemo(() => {
    const unread = messages.filter((m) => !m.isRead).length;
    return {
      all: messages.length,
      unread,
      read: messages.length - unread,
    };
  }, [messages]);

  const filteredMessages = useMemo(() => {
    if (filter === "unread") return messages.filter((m) => !m.isRead);
    if (filter === "read") return messages.filter((m) => m.isRead);
    return messages;
  }, [messages, filter]);

  const selectedMessage = useMemo(
    () =>
      filteredMessages.find((m) => m.id === selectedId) ??
      filteredMessages[0] ??
      null,
    [filteredMessages, selectedId]
  );

  const handleToggleRead = async (msg: AdminMessageItem) => {
    if (busyId) return;
    setError(null);
    setBusyId(msg.id);

    try {
      const response = await fetch(`/api/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: !msg.isRead }),
      });

      const data = (await response.json()) as {
        message?: AdminMessageItem;
        error?: string;
      };

      if (!response.ok || !data.message) {
        throw new Error(data.error || "Failed to update message status.");
      }

      setMessages((prev) =>
        prev.map((item) => (item.id === msg.id ? data.message! : item))
      );
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (busyId) return;
    setError(null);
    setBusyId(id);

    try {
      const response = await fetch(`/api/messages/${id}`, {
        method: "DELETE",
      });

      const data = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete message.");
      }

      setMessages((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      if (selectedId === id) {
        setSelectedId(null);
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Filter Tabs */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
            Inbox
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#E8E6ED] sm:text-3xl">
            Messages
          </h1>
        </div>

        <div
          role="group"
          aria-label="Filter messages"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              { key: "all", label: `All (${counts.all})` },
              { key: "unread", label: `Unread (${counts.unread})` },
              { key: "read", label: `Read (${counts.read})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              aria-pressed={filter === tab.key}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                filter === tab.key
                  ? "border-[#B7A9D6] bg-[#B7A9D6] font-semibold text-[#17171D]"
                  : "border-[#B7A9D6]/18 bg-[#25242E] text-[#96939F] hover:border-[#B7A9D6]/40 hover:text-[#E8E6ED]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
          <span>{error}</span>
        </div>
      )}

      {filteredMessages.length === 0 ? (
        <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-8 text-center text-sm text-[#96939F]">
          No {filter === "all" ? "" : `${filter} `}messages found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Messages List */}
          <div className="space-y-2.5 lg:col-span-5">
            {filteredMessages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(msg.id);
                    setConfirmDeleteId(null);
                  }}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-[#B7A9D6]/55 bg-[#2B2936]"
                      : "border-[#B7A9D6]/14 bg-[#25242E] hover:border-[#B7A9D6]/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-[#E8E6ED]">
                      {msg.name}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        msg.isRead
                          ? "border border-[#B7A9D6]/15 bg-[#17171D] text-[#96939F]"
                          : "bg-[#B7A9D6]/20 text-[#D2C8E5]"
                      }`}
                    >
                      {msg.isRead ? "Read" : "Unread"}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#96939F]">
                    {msg.message}
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-[#96939F]/75">
                    {formatDate(msg.createdAt)}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Individual Message Reader */}
          <div className="lg:col-span-7">
            {selectedMessage && (
              <div className="rounded-2xl border border-[#B7A9D6]/18 bg-[#25242E] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B7A9D6]/12 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-semibold text-[#E8E6ED]">
                        {selectedMessage.name}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                          selectedMessage.isRead
                            ? "border border-[#B7A9D6]/15 bg-[#17171D] text-[#96939F]"
                            : "bg-[#B7A9D6]/20 text-[#D2C8E5]"
                        }`}
                      >
                        {selectedMessage.isRead ? "Read" : "Unread"}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#96939F]">
                      Received {formatDate(selectedMessage.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === selectedMessage.id}
                      onClick={() => handleToggleRead(selectedMessage)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B7A9D6]/25 bg-[#17171D] px-3 py-1.5 text-xs font-medium text-[#E8E6ED] transition-colors hover:border-[#B7A9D6]/55 hover:text-[#D2C8E5] disabled:opacity-50"
                    >
                      {busyId === selectedMessage.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B7A9D6]" />
                      ) : selectedMessage.isRead ? (
                        <Mail className="h-3.5 w-3.5 text-[#B7A9D6]" />
                      ) : (
                        <MailOpen className="h-3.5 w-3.5 text-[#B7A9D6]" />
                      )}
                      <span>
                        {selectedMessage.isRead
                          ? "Mark Unread"
                          : "Mark as Read"}
                      </span>
                    </button>

                    {confirmDeleteId === selectedMessage.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === selectedMessage.id}
                          onClick={() => handleDelete(selectedMessage.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-rose-500/80 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500 disabled:opacity-50"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Confirm</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="cursor-pointer rounded-xl border border-[#B7A9D6]/20 bg-[#17171D] px-2.5 py-1.5 text-xs text-[#96939F] hover:text-[#E8E6ED]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === selectedMessage.id}
                        onClick={() => setConfirmDeleteId(selectedMessage.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-400/25 bg-[#17171D] px-3 py-1.5 text-xs font-medium text-rose-200 transition-colors hover:border-rose-400/55 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-5 whitespace-pre-wrap rounded-xl border border-[#B7A9D6]/10 bg-[#17171D]/70 p-4 text-sm leading-relaxed text-[#E8E6ED]">
                  {selectedMessage.message}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
