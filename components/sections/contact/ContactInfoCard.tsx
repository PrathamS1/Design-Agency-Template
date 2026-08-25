import * as React from "react";
import { Mail, Clock, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { Card } from "@/components/ui/Card";

export const ContactInfoCard: React.FC = () => {
  return (
    <div className="space-y-6">
      <Card hoverEffect dotsAccent className="p-8 border-slate-200 bg-white">
        <h3 className="text-lg font-bold text-slate-950 mb-6">Direct Studio Channels</h3>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Direct Email
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-semibold text-slate-950 hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center shrink-0">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Response SLA
              </span>
              <p className="text-sm font-medium text-slate-700">
                Guaranteed reply within 24 business hours
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Headquarters
              </span>
              <p className="text-sm font-medium text-slate-700">{siteConfig.location}</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 border-slate-200 bg-slate-50/70">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-slate-900 mb-1">Mutual NDA Protocol</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              We execute bilateral NDAs prior to in-depth technical or intellectual property reviews upon request.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
