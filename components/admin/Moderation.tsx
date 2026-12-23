"use client";

import Image from "next/image";
import { FormEvent, useCallback, useEffect, useState, useSyncExternalStore } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://api.gprelay.com/api/v1";
const TOKEN_KEY = "gprelay-admin-token";

type ReportStatus = "PENDING" | "REVIEWED" | "RESOLVED" | "DISMISSED";
type AdminAction = "CONTENT_REMOVED" | "USER_SUSPENDED" | "USER_BANNED" | "NO_ACTION";

interface Report {
  id: number;
  reporterId: number;
  reporterFirstname: string;
  reportedUserId: number;
  reportedUserFirstname: string;
  reportedUserLastname: string;
  contentType: string;
  contentId: number | null;
  reason: string;
  description: string | null;
  status: ReportStatus;
  resolvedAt: string | null;
  adminAction: AdminAction | null;
  createdAt: string;
}

const REASONS: Record<string, string> = {
  FRAUD: "Arnaque",
  HARASSMENT: "Harcèlement ou menaces",
  INAPPROPRIATE_CONTENT: "Contenu choquant",
  FAKE_PROFILE: "Faux profil",
  SPAM: "Publicité ou spam",
  OTHER: "Autre motif",
};

const CONTENTS: Record<string, string> = {
  USER_PROFILE: "son profil",
  TRIP: "un trajet",
  PACKAGE: "un colis",
  CHAT_MESSAGE: "un message",
  REVIEW: "un avis",
};

const OUTCOMES: Record<AdminAction, string> = {
  NO_ACTION: "Classé sans suite",
  USER_SUSPENDED: "Compte suspendu",
  USER_BANNED: "Compte banni",
  CONTENT_REMOVED: "Avis masqué",
};

const fmtDay = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

class ForbiddenError extends Error {}

// Jeton gardé pour l'onglet seulement : il disparaît quand on ferme l'onglet
const listeners = new Set<() => void>();
const tokenStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => sessionStorage.getItem(TOKEN_KEY),
  // Côté serveur (page statique), on ne sait pas encore : rien n'est affiché
  getServer: () => undefined,
  set(value: string | null) {
    if (value) sessionStorage.setItem(TOKEN_KEY, value);
    else sessionStorage.removeItem(TOKEN_KEY);
    listeners.forEach((listener) => listener());
  },
};

async function call<T>(path: string, token: string | null, body?: unknown): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (response.status === 401 || response.status === 403) {
    throw new ForbiddenError(data?.message ?? "Accès refusé.");
  }
  if (!response.ok) throw new Error(data?.message ?? "Une erreur est survenue.");
  return data as T;
}

export function Moderation() {
  const token = useSyncExternalStore<string | null | undefined>(tokenStore.subscribe, tokenStore.get, tokenStore.getServer);
  const signOut = useCallback(() => tokenStore.set(null), []);

  if (token === undefined) return null;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="GP Relay" width={36} height={36} className="rounded-full" />
            <span className="font-semibold text-gray-900">Modération</span>
          </div>
          {token && (
            <button onClick={signOut} className="text-sm font-medium text-brand-500 hover:underline">
              Se déconnecter
            </button>
          )}
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-6 py-8">
        {token ? (
          <Reports token={token} onForbidden={signOut} />
        ) : (
          <SignIn
            onSignedIn={(value) => tokenStore.set(value)}
          />
        )}
      </div>
    </main>
  );
}

function SignIn({ onSignedIn }: { onSignedIn: (token: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { token } = await call<{ token: string }>("/auth/login", null, { email: email.trim(), password });
      // On vérifie tout de suite que ce compte a les droits d'administration
      await call("/admin/reports?status=PENDING&size=1", token);
      onSignedIn(token);
    } catch (e) {
      setError(
        e instanceof ForbiddenError
          ? "Ce compte n'a pas accès à la modération, ou le mot de passe est incorrect."
          : e instanceof Error
            ? e.message
            : "Une erreur est survenue.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl border border-gray-200 p-6 max-w-sm mx-auto space-y-4">
      <h1 className="text-xl font-bold text-gray-900">Connexion</h1>
      <p className="text-sm text-gray-600">Réservé à l&apos;équipe GP Relay.</p>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Email</span>
        <input
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Mot de passe</span>
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </label>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-lg bg-brand-500 py-2.5 font-semibold text-white hover:bg-brand-600 disabled:opacity-60"
      >
        {busy ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}

type Filter = "todo" | "done";

interface Choice {
  label: string;
  status: ReportStatus;
  action: AdminAction;
  confirm?: string;
  danger?: boolean;
}

function Reports({ token, onForbidden }: { token: string; onForbidden: () => void }) {
  const [filter, setFilter] = useState<Filter>("todo");
  const [reports, setReports] = useState<Report[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const handleError = useCallback(
    (e: unknown) => {
      if (e instanceof ForbiddenError) onForbidden();
      else setError(e instanceof Error ? e.message : "Une erreur est survenue.");
    },
    [onForbidden],
  );

  const load = useCallback(async () => {
    setError(null);
    try {
      const query = filter === "todo" ? "status=PENDING&size=100" : "size=100";
      const page = await call<{ content: Report[] }>(`/admin/reports?${query}`, token);
      setReports(filter === "todo" ? page.content : page.content.filter((r) => r.status !== "PENDING"));
    } catch (e) {
      handleError(e);
    }
  }, [filter, token, handleError]);

  useEffect(() => {
    setReports(null);
    load();
  }, [load]);

  const run = async (report: Report, task: () => Promise<unknown>) => {
    setBusyId(report.id);
    setError(null);
    try {
      await task();
      await load();
    } catch (e) {
      handleError(e);
    } finally {
      setBusyId(null);
    }
  };

  const decide = (report: Report, choice: Choice) => {
    if (choice.confirm && !window.confirm(choice.confirm)) return;
    run(report, () =>
      call(`/admin/reports/${report.id}/resolve`, token, { status: choice.status, adminAction: choice.action }),
    );
  };

  const restore = (report: Report) => {
    const name = `${report.reportedUserFirstname} ${report.reportedUserLastname}`;
    if (!window.confirm(`Rétablir le compte de ${name} ? Cette personne pourra de nouveau se connecter.`)) return;
    run(report, () => call(`/admin/users/${report.reportedUserId}/restore`, token, {}));
  };

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {(
          [
            ["todo", "À traiter"],
            ["done", "Traités"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold border ${
              filter === key ? "bg-brand-500 border-brand-500 text-white" : "bg-white border-gray-300 text-gray-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {reports === null ? (
        <p className="text-gray-500">Chargement…</p>
      ) : reports.length === 0 ? (
        <p className="text-gray-600">{filter === "todo" ? "Aucun signalement à traiter." : "Aucun signalement traité."}</p>
      ) : (
        <ul className="space-y-4">
          {reports.map((report) => {
            const name = `${report.reportedUserFirstname} ${report.reportedUserLastname}`;
            const done = report.status !== "PENDING";
            const sanctioned = report.adminAction === "USER_SUSPENDED" || report.adminAction === "USER_BANNED";
            const busy = busyId === report.id;
            const choices: Choice[] = [
              { label: "Classer sans suite", status: "DISMISSED", action: "NO_ACTION" },
              ...(report.contentType === "REVIEW" && report.contentId
                ? [{ label: "Masquer l'avis", status: "RESOLVED" as const, action: "CONTENT_REMOVED" as const, confirm: "Masquer cet avis ?" }]
                : []),
              {
                label: "Suspendre le compte",
                status: "RESOLVED",
                action: "USER_SUSPENDED",
                confirm: `Suspendre le compte de ${name} ? Cette personne ne pourra plus se connecter tant que vous n'aurez pas rétabli son compte.`,
              },
              {
                label: "Bannir le compte",
                status: "RESOLVED",
                action: "USER_BANNED",
                confirm: `Bannir définitivement ${name} de GP Relay ?`,
                danger: true,
              },
            ];
            return (
              <li key={report.id} className="bg-white rounded-2xl border border-gray-200 p-5">
                <h2 className="font-semibold text-gray-900">
                  {REASONS[report.reason] ?? report.reason} · n° {report.id}
                </h2>
                <dl className="mt-3 space-y-1.5 text-sm text-gray-700">
                  <div>
                    <dt className="inline text-gray-500">Signalé : </dt>
                    <dd className="inline">
                      {name} (id {report.reportedUserId}), pour {CONTENTS[report.contentType] ?? report.contentType}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-gray-500">Par : </dt>
                    <dd className="inline">
                      {report.reporterFirstname} (id {report.reporterId}), le {fmtDay(report.createdAt)}
                    </dd>
                  </div>
                  {report.description && (
                    <div>
                      <dt className="inline text-gray-500">Description : </dt>
                      <dd className="inline">« {report.description} »</dd>
                    </div>
                  )}
                  {done && (
                    <div className="text-brand-600 font-medium">
                      {report.adminAction ? OUTCOMES[report.adminAction] : "Traité"}
                      {report.resolvedAt ? `, le ${fmtDay(report.resolvedAt)}` : ""}
                    </div>
                  )}
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {!done &&
                    choices.map((choice) => (
                      <button
                        key={choice.action}
                        disabled={busy}
                        onClick={() => decide(report, choice)}
                        className={`rounded-lg border px-3 py-2 text-sm font-medium disabled:opacity-50 ${
                          choice.danger
                            ? "border-red-300 text-red-700 hover:bg-red-50"
                            : "border-gray-300 text-gray-900 hover:bg-gray-50"
                        }`}
                      >
                        {choice.label}
                      </button>
                    ))}
                  {done && sanctioned && (
                    <button
                      disabled={busy}
                      onClick={() => restore(report)}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Rétablir le compte
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
