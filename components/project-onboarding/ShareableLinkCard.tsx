"use client";

import * as React from "react";
import Link from "next/link";
import { Copy, Check, ExternalLink, Sparkles, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export interface ShareableLinkCardProps {
  shareToken: string;
  projectName: string;
  clientCompany?: string;
}

export const ShareableLinkCard: React.FC<ShareableLinkCardProps> = ({
  shareToken,
  projectName,
  clientCompany,
}) => {
  const [copied, setCopied] = React.useState(false);
  const fullUrl = typeof window !== "undefined"
    ? `${window.location.origin}${ROUTES.ONBOARD(shareToken)}`
    : ROUTES.ONBOARD(shareToken);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  return (
    <Card className="p-6 sm:p-8 border-slate-300 bg-slate-50/70 shadow-lg">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
        <Sparkles className="h-4 w-4 text-indigo-600" />
        <span>Shareable Client Onboarding Link</span>
      </div>

      <h3 className="text-xl font-bold text-slate-950 mb-2">
        {projectName} {clientCompany ? `(${clientCompany})` : ""}
      </h3>
      <p className="text-xs text-slate-600 mb-6 leading-relaxed font-normal text-pretty">
        Send this unique tokenized link to your client. When they open it, they will complete their project kickoff form. Once submitted, the same link permanently turns into a live sprint milestone tracker.
      </p>

      {/* URL display bar */}
      <div className="flex flex-col sm:flex-row items-stretch gap-2 mb-6">
        <div className="flex-1 bg-white px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs text-slate-800 truncate flex items-center shadow-2xs">
          {fullUrl}
        </div>

        <Button
          onClick={handleCopy}
          variant="secondary"
          size="md"
          className="gap-2 shrink-0 font-semibold"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy Link</span>
            </>
          )}
        </Button>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 font-medium">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>No login required for client access</span>
        </div>

        <Link
          href={ROUTES.ONBOARD(shareToken)}
          target="_blank"
          className="inline-flex items-center gap-1 text-slate-900 hover:text-indigo-600 font-semibold transition-colors"
        >
          <span>Open public view</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Card>
  );
};
