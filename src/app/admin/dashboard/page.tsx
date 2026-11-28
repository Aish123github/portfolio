import { Suspense } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  FolderKanban,
  MailOpen,
  MessageSquare,
} from "lucide-react";
import { requireAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/models/Message";
import Project from "@/models/Project";

function formatTimestamp(dateValue: Date | string): string {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

async function DashboardOverviewContent() {
  await requireAdminSession();

  let totalMessages = 0;
  let unreadMessages = 0;
  let totalProjects = 0;
  let recentMessages: Array<{
    id: string;
    name: string;
    message: string;
    isRead: boolean;
    createdAt: Date;
  }> = [];
  let recentProjects: Array<{
    id: string;
    title: string;
    isPublic: boolean;
    updatedAt: Date;
  }> = [];
  let dbError: string | null = null;

  try {
    await connectToDatabase();

    const [
      msgCount,
      unreadCount,
      projCount,
      latestMessages,
      latestProjects,
    ] = await Promise.all([
      Message.countDocuments(),
      Message.countDocuments({ isRead: false }),
      Project.countDocuments(),
      Message.find().sort({ createdAt: -1 }).limit(5).lean(),
      Project.find().sort({ updatedAt: -1 }).limit(3).lean(),
    ]);

    totalMessages = msgCount;
    unreadMessages = unreadCount;
    totalProjects = projCount;

    recentMessages = latestMessages.map((doc) => ({
      id: doc._id.toString(),
      name: doc.name,
      message: doc.message,
      isRead: Boolean(doc.isRead),
      createdAt: doc.createdAt,
    }));

    recentProjects = latestProjects.map((doc) => ({
      id: doc._id.toString(),
      title: doc.title,
      isPublic: Boolean(doc.isPublic),
      updatedAt: doc.updatedAt,
    }));
  } catch (error) {
    dbError =
      error instanceof Error
        ? error.message
        : "Unable to load dashboard statistics from MongoDB.";
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-[#B7A9D6]">
          Dashboard Overview
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#E8E6ED] sm:text-3xl">
          Portfolio Control Center
        </h1>
      </div>

      {dbError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
          <div>
            <p className="font-semibold">Database connection notice</p>
            <p className="mt-0.5 text-xs text-rose-200/85">{dbError}</p>
          </div>
        </div>
      )}

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#96939F]">
              Total Messages
            </span>
            <MessageSquare className="h-4 w-4 text-[#B7A9D6]" />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-[#E8E6ED]">
            {totalMessages}
          </p>
          <p className="mt-1 text-xs text-[#96939F]">Saved in MongoDB Atlas</p>
        </div>

        <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#96939F]">
              Unread Messages
            </span>
            <MailOpen className="h-4 w-4 text-[#B7A9D6]" />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-[#D2C8E5]">
            {unreadMessages}
          </p>
          <p className="mt-1 text-xs text-[#96939F]">Awaiting your review</p>
        </div>

        <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-[#96939F]">
              Total Projects
            </span>
            <FolderKanban className="h-4 w-4 text-[#B7A9D6]" />
          </div>
          <p className="mt-3 font-mono text-3xl font-bold text-[#E8E6ED]">
            {totalProjects}
          </p>
          <p className="mt-1 text-xs text-[#96939F]">Stored in Projects DB</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#E8E6ED]">
              Recent Messages
            </h2>
            <Link
              href="/admin/dashboard/messages"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#B7A9D6] hover:text-[#D2C8E5]"
            >
              <span>Manage</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentMessages.length > 0 ? (
            <ul className="mt-4 divide-y divide-[#B7A9D6]/10">
              {recentMessages.map((msg) => (
                <li key={msg.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#E8E6ED]">
                      {msg.name}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        msg.isRead
                          ? "border border-[#B7A9D6]/15 bg-[#17171D] text-[#96939F]"
                          : "bg-[#B7A9D6]/20 text-[#D2C8E5]"
                      }`}
                    >
                      {msg.isRead ? "Read" : "Unread"}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[#96939F]">
                    {msg.message}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#96939F]/80">
                    {formatTimestamp(msg.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-[#96939F]">
              No messages received yet.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#E8E6ED]">
              Recent Projects Activity
            </h2>
            <Link
              href="/admin/dashboard/projects"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#B7A9D6] hover:text-[#D2C8E5]"
            >
              <span>Manage</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentProjects.length > 0 ? (
            <ul className="mt-4 divide-y divide-[#B7A9D6]/10">
              {recentProjects.map((project) => (
                <li
                  key={project.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#E8E6ED]">
                      {project.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#96939F]">
                      Updated {formatTimestamp(project.updatedAt)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                      project.isPublic
                        ? "bg-[#B7A9D6]/20 text-[#D2C8E5]"
                        : "border border-[#B7A9D6]/15 bg-[#17171D] text-[#96939F]"
                    }`}
                  >
                    {project.isPublic ? "Public" : "Hidden"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs leading-relaxed text-[#96939F]">
              No projects saved in MongoDB yet. In Phase 8, you&apos;ll be able
              to add, edit, publish, and seed your projects directly from the
              Projects Manager.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="h-80 animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]" />
      }
    >
      <DashboardOverviewContent />
    </Suspense>
  );
}
