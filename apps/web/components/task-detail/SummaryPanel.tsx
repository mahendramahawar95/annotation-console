"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";

interface SummaryPanelProps {
  summary: string;
  loading: boolean;
  error: string | null;
}

export default function SummaryPanel({
  summary,
  loading,
  error,
}: SummaryPanelProps) {
  if (loading && summary.length === 0) {
    return <p className="text-gray-500">Loading summary...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!summary) {
    return <p className="text-gray-500">No summary available.</p>;
  }

  return (
    <div className="prose max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
      >
        {summary}
      </ReactMarkdown>
    </div>
  );
}
