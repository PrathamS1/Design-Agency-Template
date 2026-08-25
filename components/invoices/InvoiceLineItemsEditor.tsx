"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/formatters";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export interface LineItemDraft {
  description: string;
  qty: number;
  rate: number;
}

export interface InvoiceLineItemsEditorProps {
  items: LineItemDraft[];
  onChange: (items: LineItemDraft[]) => void;
}

export const InvoiceLineItemsEditor: React.FC<InvoiceLineItemsEditorProps> = ({
  items,
  onChange,
}) => {
  const addItem = () => {
    onChange([...items, { description: "", qty: 1, rate: 1000 }]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof LineItemDraft, val: string | number) => {
    const updated = [...items];
    updated[index] = {
      ...updated[index],
      [field]: typeof val === "string" && (field === "qty" || field === "rate") ? Number(val) || 0 : val,
    };
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Line Items
        </span>
        <Button
          type="button"
          onClick={addItem}
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs font-semibold"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Item</span>
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-end sm:items-center gap-3"
          >
            <div className="flex-1 w-full">
              <Input
                placeholder="Description (e.g. Design Token Library Sync)"
                value={item.description}
                onChange={(e) => updateItem(idx, "description", e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="w-24">
              <Input
                type="number"
                min="1"
                placeholder="Qty"
                value={item.qty}
                onChange={(e) => updateItem(idx, "qty", e.target.value)}
                className="text-xs text-center tabular-nums"
              />
            </div>

            <div className="w-32">
              <Input
                type="number"
                min="0"
                placeholder="Rate ($)"
                value={item.rate}
                onChange={(e) => updateItem(idx, "rate", e.target.value)}
                className="text-xs tabular-nums"
              />
            </div>

            <div className="w-28 text-right font-mono font-bold text-xs text-slate-950 tabular-nums">
              {formatCurrency(item.qty * item.rate)}
            </div>

            <button
              type="button"
              onClick={() => removeItem(idx)}
              disabled={items.length <= 1}
              className="p-2 text-slate-400 hover:text-rose-600 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors cursor-pointer"
              aria-label="Remove item"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
