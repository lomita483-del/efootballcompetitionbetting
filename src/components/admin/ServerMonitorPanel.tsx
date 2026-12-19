import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Activity, AlertTriangle, CheckCircle2, Clock3, Database, ExternalLink, Globe, Pause, Play, RefreshCw, Server, ShieldCheck, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getServerMonitorSnapshot } from "@/lib/server-monitor.functions";

type Snapshot = Awaited<ReturnType<typeof getServerMonitorSnapshot>>;
type Incident = { at: string; message: string };

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

function nextKeepAlive() {
  const now = new Date();
  const next = new Date(now);
  next.setUTCMinutes(17, 0, 0);
  next.setUTCHours(Math.floor(now.getUTCHours() / 6) * 6);
  if (next <= now) next.setUTCHours(next.getUTCHours() + 6);
  return next;
}

function StatusPill({ ok, label }: { ok: boolean | null; label: string }) {
  const cls = ok === true
    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
    : ok === false
      ? "border-destructive/40 bg-destructive/10 text-destructive"
      : "border-amber-500/40 bg-amber-500/10 text-amber-300";
  return <Badge variant="outline" className={cls}>{label}</Badge>;
}

function MetricCard({ icon: Icon, title, value, detail, status }: {
  icon: any; title: string; value: string; detail: string; status: boolean | null;
}) {
  return (
    <Card className="glass-strong p-4 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{title}</span>
        <Icon className="h-4 w-4 text-primary shrink-0" />
      </div>
      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span className="text-xl font-black">{value}</span>
        <StatusPill ok={status} label={status === true ? "Operational" : status === false ? "Issue detected" : "Unknown"} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground break-words">{detail}</p>
    </Card>
  );
}

export function ServerMonitorPanel() {
  const runHealthCheck = useServerFn(getServerMonitorSnapshot);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [requestLatency, setRequestLatency] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    const started = Date.now();
    try {
      const result = await runHealthCheck();
      setRequestLatency(Date.now() - started);
      setSnapshot(result);
      if (result.database.status !== "reachable") {
        setIncidents((previous) => [{ at: result.checkedAt, message: result.database.message }, ...previous].slice(0, 8));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Health check failed.";
      setError(message);
      setIncidents((previous) => [{ at: new Date().toISOString(), message }, ...previous].slice(0, 8));
    } finally {
      setLoading(false);
    }
  }, [runHealthCheck, loading]);

  useEffect(() => { void refresh(); }, []);
  useEffect(() => {
    if (!autoRefresh) return;
    const timer = window.setInterval(() => { void refresh(); }, 5 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [autoRefresh, refresh]);

  const dbOk = snapshot?.database.status === "reachable";
  const apiOk = !!snapshot && !error;
  const keepAliveRun = snapshot?.keepAlive.latestRun;
  const workflowOk = snapshot?.keepAlive.status === "available"
    ? keepAliveRun ? keepAliveRun.status === "completed" && keepAliveRun.conclusion === "success" : null
    : null;
  const nextRun = nextKeepAlive();

  return (
    <div className="space-y-4">
      <Card className="glass-strong p-4 sm:p-5 space-y-4">
        <div className="flex items-start gap-3 flex-wrap">
          <div className="h-11 w-11 rounded-xl border border-primary/30 bg-primary/10 grid place-items-center shrink-0">
            <Server className="h-5 w-5 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-black">Server Monitor</h2>
              <StatusPill ok={apiOk && dbOk} label={apiOk && dbOk ? "Platform responding" : error || (snapshot ? "Database unreachable" : "Awaiting check")} />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Live read-only checks for the website API, Supabase database, and scheduled keep-alive workflow.</p>
            <p className="text-[11px] text-muted-foreground mt-1">Last checked: {formatDate(snapshot?.checkedAt)}</p>
          </div>
          <div className="flex gap-2 ml-auto">
            <Button size="sm" variant="outline" onClick={() => setAutoRefresh((v) => !v)}>
              {autoRefresh ? <Pause className="h-3.5 w-3.5 mr-1.5" /> : <Play className="h-3.5 w-3.5 mr-1.5" />}
              {autoRefresh ? "Pause" : "Resume"}
            </Button>
            <Button size="sm" onClick={() => void refresh()} disabled={loading}>
              <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "Checking…" : "Run health check"}
            </Button>
          </div>
        </div>
        {error && <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        <MetricCard icon={Globe} title="Website / Admin API" value={apiOk ? "Responding" : "Unknown"} detail={requestLatency == null ? "Round-trip latency not measured yet." : `Health-check request: ${requestLatency} ms`} status={apiOk} />
        <MetricCard icon={Database} title="Supabase Database" value={dbOk ? "Reachable" : snapshot ? "Unreachable" : "Unknown"} detail={snapshot?.database.message ?? "Waiting for an authenticated read-only query."} status={snapshot ? dbOk : null} />
        <MetricCard icon={Activity} title="Keep-alive Workflow" value={keepAliveRun ? keepAliveRun.conclusion ?? keepAliveRun.status : snapshot?.keepAlive.status === "available" ? "No runs yet" : "Unavailable"} detail={snapshot?.keepAlive.message ?? "Waiting for GitHub Actions status."} status={workflowOk} />
      </div>

      <Card className="glass p-4 space-y-3">
        <div className="flex items-center gap-2 font-bold"><Clock3 className="h-4 w-4 text-primary" />Supabase Keep-alive Schedule</div>
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-muted/30 border border-border/50 p-3">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Configured schedule</div>
            <div className="font-semibold mt-1">Every 6 hours · 17 minutes past</div>
            <div className="text-xs text-muted-foreground mt-1">UTC · 01:17, 07:17, 13:17 and 19:17 WAT (Nigeria)</div>
          </div>
          <div className="rounded-lg bg-muted/30 border border-border/50 p-3">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Next scheduled check</div>
            <div className="font-semibold mt-1">{nextRun.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground mt-1">Calculated from the workflow cron schedule.</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>Latest run: {formatDate(keepAliveRun?.createdAt)}</span>
          {keepAliveRun?.url && <a href={keepAliveRun.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">Open GitHub run <ExternalLink className="h-3 w-3" /></a>}
        </div>
        {snapshot?.keepAlive.latestRun?.status === "completed" && snapshot.keepAlive.latestRun.conclusion !== "success" && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">The latest keep-alive run did not complete successfully. Check its GitHub run log for details.</div>
        )}
      </Card>

      <Card className="glass p-4 space-y-3">
        <div className="flex items-center gap-2 font-bold"><ShieldCheck className="h-4 w-4 text-primary" />Incident & Check History</div>
        <p className="text-xs text-muted-foreground">Recent failures recorded during this open monitoring session. This history is held in page memory and is not a persistent incident archive.</p>
        {incidents.length === 0
          ? <div className="text-sm text-muted-foreground flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" />No health-check failures recorded in this session.</div>
          : incidents.map((incident, index) => (
            <div key={`${incident.at}-${index}`} className="border-b border-border/50 last:border-0 pb-2 last:pb-0">
              <div className="text-xs font-semibold text-destructive">{incident.message}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{formatDate(incident.at)}</div>
            </div>
          ))}
      </Card>

      <Card className="glass p-4">
        <div className="flex items-center gap-2 font-bold mb-2"><WifiOff className="h-4 w-4 text-muted-foreground" />Metrics & access limitations</div>
        <p className="text-xs text-muted-foreground">CPU, memory, database size, active database connections, and exact Supabase project pause state are not available through the current public/authenticated access. A failed database request means unreachable or a possible pause; it does not prove the project is paused.</p>
      </Card>
    </div>
  );
}
