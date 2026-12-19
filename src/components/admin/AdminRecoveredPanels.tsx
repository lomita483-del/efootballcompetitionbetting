import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { loadStandings } from "@/lib/leaderboard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

function money(value: unknown) {
  return Number(value ?? 0).toLocaleString();
}

function Empty({ children }: { children: ReactNode }) {
  return <Card className="glass p-5 text-sm text-muted-foreground">{children}</Card>;
}

/** Withdrawal queue restored as an explicit admin workflow; no payout is initiated here. */
export function WithdrawalsPanel() {
  const [rows, setRows] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<Record<string, any>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  async function load() {
    const { data, error } = await supabase.from("withdrawal_requests").select("*").order("created_at", { ascending: false }).limit(100);
    if (error) { toast.error("Could not load withdrawals", { description: error.message }); return; }
    const list = data ?? [];
    setRows(list);
    const ids = [...new Set(list.map((r: any) => r.user_id).filter(Boolean))];
    if (ids.length) {
      const { data: people } = await supabase.from("profiles").select("id,full_name,ingame_name,gang_name,email").in("id", ids);
      const map: Record<string, any> = {};
      (people ?? []).forEach((p: any) => { map[p.id] = p; });
      setProfiles(map);
    }
  }
  useEffect(() => { void load(); }, []);

  async function review(row: any, approve: boolean) {
    if (busy) return;
    const reason = (notes[row.id] ?? "").trim();
    if (!approve && !reason) { toast.error("Add a reason before denying this request."); return; }
    setBusy(row.id);
    const { data: auth } = await supabase.auth.getUser();
    const userId = auth.user?.id;
    const { error } = await supabase.from("withdrawal_requests").update({
      status: approve ? "approved" : "denied",
      admin_note: reason || null,
      reviewed_by: userId ?? null,
      reviewed_at: new Date().toISOString(),
    } as any).eq("id", row.id).eq("status", "pending");
    if (error) {
      toast.error("Could not review request", { description: error.message });
      setBusy(null);
      return;
    }
    await supabase.from("notifications").insert({
      user_id: row.user_id,
      title: approve ? "Withdrawal approved" : "Withdrawal denied",
      body: approve ? `Your withdrawal of ${money(row.amount)} is approved.` : `Reason: ${reason}`,
    } as any);
    await supabase.rpc("admin_log_action", {
      _action: approve ? "withdrawal_approved" : "withdrawal_denied",
      _target_type: "withdrawal_request",
      _target_id: row.id,
      _metadata: { amount: row.amount, reason, source: "admin_console" },
    } as any);
    toast.success(approve ? "Request marked approved" : "Request denied", {
      description: "This records the review decision; it does not send a bank/mobile-money payout.",
    });
    setBusy(null);
    await load();
  }

  return <div className="space-y-3">
    <Card className="glass-strong p-4">
      <div className="font-bold">Withdrawal requests</div>
      <p className="mt-1 text-xs text-muted-foreground">Review queue and decision history. Approving here records the request status only; it does not initiate an external cash transfer.</p>
    </Card>
    {rows.length === 0 && <Empty>No withdrawal requests found.</Empty>}
    {rows.map((r) => {
      const p = profiles[r.user_id];
      return <Card key={r.id} className="glass p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold">{money(r.amount)} tokens <span className="text-xs font-normal text-muted-foreground">· {p?.ingame_name || p?.full_name || r.ingame_name || "Unknown player"}</span></div>
          <Badge variant="outline" className="capitalize">{r.status}</Badge>
        </div>
        <div className="text-xs text-muted-foreground">{p?.email || ""}{p?.gang_name ? ` · ${p.gang_name}` : ""}{r.ticket_ref ? ` · Ref ${r.ticket_ref}` : ""} · {r.created_at ? new Date(r.created_at).toLocaleString() : "Date unavailable"}</div>
        {r.admin_note && <p className="text-xs text-muted-foreground">Review note: {r.admin_note}</p>}
        {r.status === "pending" && <>
          <Textarea rows={2} placeholder="Reason (required to deny)" value={notes[r.id] ?? ""} onChange={(e) => setNotes((v) => ({ ...v, [r.id]: e.target.value }))} />
          <div className="flex gap-2">
            <Button size="sm" variant="destructive" disabled={!!busy} onClick={() => void review(r, false)}>{busy === r.id ? "Saving…" : "Deny"}</Button>
            <Button size="sm" disabled={!!busy} onClick={() => void review(r, true)}>{busy === r.id ? "Saving…" : "Approve status"}</Button>
          </div>
        </>}
      </Card>;
    })}
  </div>;
}

export function LeaderboardAdminPanel() {
  const [data, setData] = useState<{ gangs: any[]; shooters: any[] }>({ gangs: [], shooters: [] });
  const [kind, setKind] = useState<"gangs" | "shooters">("gangs");
  const [loading, setLoading] = useState(true);
  async function load() {
    setLoading(true);
    try { const result = await loadStandings(); setData({ gangs: result.gangs ?? [], shooters: result.shooters ?? [] }); }
    catch (e) { toast.error("Could not load leaderboard", { description: e instanceof Error ? e.message : "Unknown error" }); }
    finally { setLoading(false); }
  }
  useEffect(() => { void load(); }, []);
  const rows = data[kind];
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="font-bold">Leaderboard standings</div>
      <div className="flex gap-2">
        <Button size="sm" variant={kind === "gangs" ? "default" : "outline"} onClick={() => setKind("gangs")}>Gangs</Button>
        <Button size="sm" variant={kind === "shooters" ? "default" : "outline"} onClick={() => setKind("shooters")}>Shooters</Button>
        <Button size="sm" variant="outline" onClick={() => void load()}>Refresh</Button>
      </div>
    </div>
    <Card className="glass p-3 overflow-x-auto">
      {loading ? <p className="text-sm text-muted-foreground">Loading standings…</p> : rows.length === 0 ? <p className="text-sm text-muted-foreground">No standings available.</p> :
        <table className="w-full text-xs"><thead><tr className="text-left text-muted-foreground border-b border-border"><th className="p-2">#</th><th className="p-2">Name</th><th className="p-2">W</th><th className="p-2">L</th><th className="p-2">PTS</th></tr></thead>
        <tbody>{rows.map((r: any, i: number) => <tr key={r.id ?? r.name ?? i} className="border-b border-border/40"><td className="p-2">{i + 1}</td><td className="p-2 font-semibold">{r.name}</td><td className="p-2">{r.W ?? r.wins ?? 0}</td><td className="p-2">{r.L ?? r.losses ?? 0}</td><td className="p-2 text-emerald-400 font-bold">{r.PTS ?? r.points ?? 0}</td></tr>)}</tbody></table>}
    </Card>
  </div>;
}

export function BetTrackerPanel() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("bets").select("*").order("created_at", { ascending: false }).limit(100);
    if (error) toast.error("Could not load bet tracker", { description: error.message });
    setRows(data ?? []);
    setLoading(false);
  }
  useEffect(() => { void load(); }, []);
  const filtered = rows.filter((r) => [r.id, r.status, r.user_id, r.match_id].some((v) => String(v ?? "").toLowerCase().includes(query.toLowerCase())));
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center gap-2"><Input className="max-w-sm" placeholder="Search bet ID, player ID or status…" value={query} onChange={(e) => setQuery(e.target.value)} /><Button size="sm" variant="outline" onClick={() => void load()}>Refresh</Button></div>
    <Card className="glass p-3 overflow-x-auto">
      {loading ? <p className="text-sm text-muted-foreground">Loading bets…</p> : filtered.length === 0 ? <p className="text-sm text-muted-foreground">No matching bets.</p> :
        <table className="w-full text-xs"><thead><tr className="text-left text-muted-foreground border-b border-border"><th className="p-2">Created</th><th className="p-2">Player</th><th className="p-2">Stake</th><th className="p-2">Odds</th><th className="p-2">Status</th><th className="p-2">ID</th></tr></thead>
        <tbody>{filtered.map((r) => <tr key={r.id} className="border-b border-border/40"><td className="p-2 whitespace-nowrap">{r.created_at ? new Date(r.created_at).toLocaleString() : "—"}</td><td className="p-2 font-mono">{String(r.user_id ?? "—").slice(0, 10)}</td><td className="p-2">{money(r.stake ?? r.amount)}</td><td className="p-2">{r.total_odds ?? r.odds ?? "—"}</td><td className="p-2"><Badge variant="outline" className="capitalize">{r.status ?? "unknown"}</Badge></td><td className="p-2 font-mono">{String(r.id).slice(0, 12)}</td></tr>)}</tbody></table>}
    </Card>
  </div>;
}

export function SettingsPanel() {
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("app_settings").select("id,require_login,site_name,site_bg_url,nav_bg_url,admin_hero_url").eq("id", 1).maybeSingle();
    if (error) toast.error("Could not load platform settings", { description: error.message });
    setSettings(data ?? null);
    setLoading(false);
  }
  useEffect(() => { void load(); }, []);
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><div className="font-bold">Platform settings</div><Button size="sm" variant="outline" onClick={() => void load()}>Refresh</Button></div>
    {loading ? <Empty>Loading settings…</Empty> : !settings ? <Empty>Settings row is unavailable. Check the app_settings table permissions.</Empty> :
      <Card className="glass p-4 space-y-3">
        <div className="flex items-center justify-between gap-3"><span className="text-sm">Login required for visitors</span><Badge variant="outline">{settings.require_login ? "Enabled" : "Disabled"}</Badge></div>
        <div className="text-sm">Site name: <span className="text-muted-foreground">{settings.site_name || "Not configured"}</span></div>
        <div className="grid gap-2 text-xs text-muted-foreground"><div>Site background: {settings.site_bg_url ? "Configured" : "Default"}</div><div>Navigation background: {settings.nav_bg_url ? "Configured" : "Default"}</div><div>Admin banner: {settings.admin_hero_url ? "Configured" : "Default"}</div></div>
        <p className="text-xs text-muted-foreground">This restored settings view is read-only. Existing configuration is preserved; no platform setting is changed by opening this panel.</p>
      </Card>}
  </div>;
}

export function AttendancePanel() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  async function load() {
    setLoading(true);
    const { data, error } = await supabase.from("matches").select("id,name,status,start_time,home_present,away_present,home_team:teams!home_team_id(name),away_team:teams!away_team_id(name)").order("start_time", { ascending: false }).limit(60);
    if (error) toast.error("Could not load match attendance", { description: error.message });
    setRows(data ?? []);
    setLoading(false);
  }
  useEffect(() => { void load(); }, []);
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><div className="font-bold">Match attendance</div><Button size="sm" variant="outline" onClick={() => void load()}>Refresh</Button></div>
    <Card className="glass p-3 overflow-x-auto">
      {loading ? <p className="text-sm text-muted-foreground">Loading attendance…</p> : rows.length === 0 ? <p className="text-sm text-muted-foreground">No matches found.</p> :
        <table className="w-full text-xs"><thead><tr className="text-left text-muted-foreground border-b border-border"><th className="p-2">Match</th><th className="p-2">Status</th><th className="p-2">Home</th><th className="p-2">Away</th><th className="p-2">Kick-off</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id} className="border-b border-border/40"><td className="p-2">{r.name || `${r.home_team?.name ?? "Home"} vs ${r.away_team?.name ?? "Away"}`}</td><td className="p-2 capitalize">{r.status}</td><td className="p-2"><Badge variant="outline">{r.home_present ? "Present" : "Absent"}</Badge></td><td className="p-2"><Badge variant="outline">{r.away_present ? "Present" : "Absent"}</Badge></td><td className="p-2 whitespace-nowrap">{r.start_time ? new Date(r.start_time).toLocaleString() : "—"}</td></tr>)}</tbody></table>}
    </Card>
  </div>;
}

export function LiveScoreEditor({ m, onSave }: { m: any; onSave: (home: number, away: number) => void }) {
  const [home, setHome] = useState(String(m.home_score ?? 0));
  const [away, setAway] = useState(String(m.away_score ?? 0));
  return <div className="inline-flex items-center gap-1">
    <Input aria-label="Home score" inputMode="numeric" className="h-8 w-14 px-1 text-center" value={home} onChange={(e) => setHome(e.target.value.replace(/[^0-9]/g, ""))} />
    <span className="text-xs">:</span>
    <Input aria-label="Away score" inputMode="numeric" className="h-8 w-14 px-1 text-center" value={away} onChange={(e) => setAway(e.target.value.replace(/[^0-9]/g, ""))} />
    <Button size="sm" className="h-8" onClick={() => onSave(Math.max(0, Number(home)), Math.max(0, Number(away)))}>Save score</Button>
  </div>;
}
