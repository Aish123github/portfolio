import { Suspense } from "react";
import { AlertCircle } from "lucide-react";
import MessagesManager, {
  type AdminMessageItem,
} from "@/components/admin/MessagesManager";
import { requireAdminSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Message from "@/models/Message";

async function AdminMessagesContent() {
  await requireAdminSession();

  let messages: AdminMessageItem[] = [];
  let errMsg: string | null = null;

  try {
    await connectToDatabase();
    const docs = await Message.find().sort({ createdAt: -1 }).lean();

    messages = docs.map((doc) => ({
      id: doc._id.toString(),
      name: doc.name,
      message: doc.message,
      isRead: Boolean(doc.isRead),
      createdAt: doc.createdAt.toISOString(),
    }));
  } catch (error) {
    errMsg =
      error instanceof Error
        ? error.message
        : "Unable to load messages from MongoDB.";
  }

  if (errMsg) {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-5 text-sm text-rose-200"
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
        <div>
          <p className="font-semibold">Unable to load messages</p>
          <p className="mt-1 text-xs text-rose-200/85">{errMsg}</p>
        </div>
      </div>
    );
  }

  return <MessagesManager initialMessages={messages} />;
}

export default function AdminMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-2xl border border-[#B7A9D6]/14 bg-[#25242E]" />
      }
    >
      <AdminMessagesContent />
    </Suspense>
  );
}
