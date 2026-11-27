import { useRef } from "react";
import { ImageUp, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useDemo } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BrandMark({ dark = false, className }: { dark?: boolean; className?: string }) {
  const { state } = useDemo();
  if (state.logo) {
    return <img src={state.logo} alt="BREATHE FORWARD logo" className={cn("h-10 w-auto max-w-[170px] object-contain", className)} />;
  }
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className={cn("relative grid h-9 w-9 place-items-center rounded-xl", dark ? "bg-ocean" : "bg-ice")}>
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
          <path d="M5 12c6 0 8-3 13-3a4 4 0 1 1-3 6.7" fill="none" stroke="var(--electric)" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M5 19c8 0 11 2 16 2a3.5 3.5 0 1 0-2.5-6" fill="none" stroke="var(--cyan)" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </span>
      <span className={cn("font-display text-[0.8rem] font-semibold leading-[1.05] tracking-[0.12em]", dark ? "text-on-dark" : "text-primary")}>
        BREATHE<br />FORWARD
      </span>
    </span>
  );
}

const ACCEPT = "image/png,image/jpeg,image/svg+xml,image/webp";

export function LogoUploader() {
  const { state, setLogo } = useDemo();
  const input = useRef<HTMLInputElement>(null);

  const onFile = (file?: File) => {
    if (!file) return;
    if (!ACCEPT.split(",").includes(file.type)) { toast.error("Please choose a PNG, JPG, SVG or WebP file."); return; }
    if (file.size > 1_500_000) { toast.error("This logo is larger than 1.5 MB. Please choose a smaller file."); return; }
    const reader = new FileReader();
    reader.onload = () => { setLogo(String(reader.result)); toast.success(state.logo ? "Logo replaced" : "Logo uploaded", { description: "It now appears across the site." }); };
    reader.onerror = () => toast.error("That file could not be read. Please try another.");
    reader.readAsDataURL(file);
  };

  return (
    <div className="grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center">
      <div className="grid h-28 place-items-center rounded-xl border border-dashed bg-[repeating-conic-gradient(var(--muted)_0_25%,var(--card)_0_50%)] bg-[length:16px_16px] p-4">
        {state.logo ? <img src={state.logo} alt="Logo preview" className="max-h-full max-w-full object-contain" /> : <BrandMark />}
      </div>
      <div>
        <p className="text-sm text-muted-foreground">PNG, JPG, SVG or WebP, up to 1.5 MB. Your logo keeps its shape and is never cropped. It is saved in this browser only.</p>
        <input ref={input} type="file" accept={ACCEPT} className="sr-only" aria-label="Upload logo file" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={() => input.current?.click()}>{state.logo ? <><RefreshCw /> Replace logo</> : <><ImageUp /> Upload logo</>}</Button>
          {state.logo && <Button variant="outline" onClick={() => { setLogo(null); toast("Logo removed", { description: "The temporary brand mark is back." }); }}><Trash2 /> Remove</Button>}
        </div>
      </div>
    </div>
  );
}
