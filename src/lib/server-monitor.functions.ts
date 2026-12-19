import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Admin-only, read-only health snapshot.
 * Uses the caller's authenticated Supabase client and public GitHub Actions API.
 * No service-role key, database writes, or gameplay endpoints are involved.
 */
export const getServerMonitorSnapshot = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });

    if (roleError || !allowed) {
      throw new Error("Forbidden: Super Admin access is required.");
    }

    const checkedAt = new Date().toISOString();
    const dbStartedAt = Date.now();
    let database: { status: "reachable" | "unreachable"; latencyMs: number; message: string };

    try {
      // A lightweight read-only query against the same public table used by
      // the scheduled keep-alive workflow. It never modifies production data.
      const { error } = await context.supabase.from("news").select("id").limit(1);
      database = error
        ? { status: "unreachable", latencyMs: Date.now() - dbStartedAt, message: error.message }
        : { status: "reachable", latencyMs: Date.now() - dbStartedAt, message: "Authenticated database read succeeded." };
    } catch (error) {
      database = {
        status: "unreachable",
        latencyMs: Date.now() - dbStartedAt,
        message: error instanceof Error ? error.message : "Database request failed.",
      };
    }

    let keepAlive: {
      status: "available" | "unavailable";
      workflow: string;
      schedule: string;
      latestRun: null | { status: string; conclusion: string | null; createdAt: string; url: string };
      message: string;
    } = {
      status: "unavailable",
      workflow: "Supabase inactivity keep-alive",
      schedule: "Every 6 hours at 17 minutes past the hour (UTC)",
      latestRun: null,
      message: "GitHub Actions status is currently unavailable.",
    };

    try {
      const response = await fetch(
        "https://api.github.com/repos/lomita483-del/efootballcompetitionbetting/actions/workflows/supabase-keepalive.yml/runs?per_page=1",
        {
          headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
          signal: AbortSignal.timeout(7000),
          cache: "no-store",
        },
      );

      if (response.ok) {
        const payload = await response.json();
        const run = payload.workflow_runs?.[0];
        keepAlive = {
          status: "available",
          workflow: "Supabase inactivity keep-alive",
          schedule: "Every 6 hours at 17 minutes past the hour (UTC)",
          latestRun: run
            ? {
                status: String(run.status ?? "unknown"),
                conclusion: run.conclusion ? String(run.conclusion) : null,
                createdAt: String(run.created_at),
                url: String(run.html_url),
              }
            : null,
          message: run ? "Latest GitHub Actions run retrieved." : "No workflow runs have been recorded yet.",
        };
      } else {
        keepAlive.message = `GitHub Actions returned HTTP ${response.status}.`;
      }
    } catch {
      keepAlive.message = "Could not reach the public GitHub Actions API.";
    }

    return {
      checkedAt,
      api: { status: "operational" as const, message: "Admin health-check endpoint responded successfully." },
      database,
      keepAlive,
    };
  });
