interface MessageBubbleProps {
  text: string;
  timestamp: string;
  sent: boolean;
}

export default function MessageBubble({ text, timestamp, sent }: MessageBubbleProps) {
  return (
    <div className={`flex flex-col gap-1 ${sent ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm text-white ${
          sent
            ? "bg-gradient-to-r from-emerald-500 to-teal-600 rounded-br-sm"
            : "bg-slate-700 rounded-bl-sm"
        }`}
      >
        {text}
      </div>
      <span className="text-xs text-slate-500">{timestamp}</span>
    </div>
  );
}
