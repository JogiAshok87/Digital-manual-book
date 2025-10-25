import { Check, X } from "lucide-react";

interface ChecklistItemProps {
  text: string;
  type: "do" | "dont";
}

export function ChecklistItem({ text, type }: ChecklistItemProps) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border transition-all hover:border-primary/50">
      <div
        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
          type === "do" ? "bg-success/20" : "bg-destructive/20"
        }`}
      >
        {type === "do" ? (
          <Check className="h-4 w-4 text-success" />
        ) : (
          <X className="h-4 w-4 text-destructive" />
        )}
      </div>
      <p className="text-sm text-foreground flex-1">{text}</p>
    </div>
  );
}
