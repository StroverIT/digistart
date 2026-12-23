"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownUp,
  CalendarPlus,
  Check,
  CheckCircle2,
  CircleDot,
  Copy,
  Eye,
  ExternalLink,
  FlaskConical,
  Mail,
  RotateCcw,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { buildManualBookingHref } from "@/lib/consultation/manual-booking-prefill";
import {
  getGoogleFreeAnalysisStatusLabel,
  getGoogleFreeAnalysisUrgencyLabel,
  GOOGLE_FREE_ANALYSIS_PAGE_PATH,
  GOOGLE_FREE_ANALYSIS_STATUS_OPTIONS,
  GOOGLE_FREE_ANALYSIS_URGENCY_OPTIONS,
  googleFreeAnalysisAdminFields,
  googleFreeAnalysisFormFields,
} from "@/lib/data/google-free-analysis-content";
import {
  PROMISED_ANALYSIS_EMAIL_SUBJECT,
  PROMISED_ANALYSIS_TEMPLATE_OPTIONS,
  PROMISED_ANALYSIS_TEST_INBOX,
  type PromisedAnalysisEmailTemplate,
} from "@/lib/emails/google-promised-analysis-constants";
import type {
  GoogleFreeAnalysisLeadRow,
  GoogleFreeAnalysisLeadStatus,
} from "@/lib/types";
import { cn } from "@/lib/utils";

type StatusFilter = GoogleFreeAnalysisLeadStatus | "all";

const STATUS_DOT_CLASS: Record<GoogleFreeAnalysisLeadStatus, string> = {
  pending: "bg-red-500",
  in_progress: "bg-amber-400",
  done: "bg-emerald-500",
};

const STATUS_CHANGE_TOAST: Record<GoogleFreeAnalysisLeadStatus, string> = {
  pending: "Маркирано като чака видео",
  in_progress: "Маркирано като в прогрес",
  done: "Маркирано като готов",
};

function formatBgDate(iso: string) {
  return new Date(iso).toLocaleString("bg-BG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Sofia",
  });
}

function toHref(value: string) {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} е копиран`);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("Неуспешно копиране");
    }
  }, [label, value]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="h-8 w-8 shrink-0 text-muted-foreground"
      onClick={() => void onCopy()}
      aria-label={`Копирай ${label.toLowerCase()}`}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
    </Button>
  );
}

function FormAnswer({
  label,
  value,
  href,
  copyable = false,
}: {
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium leading-none">{label}</p>
      <div className="flex items-start gap-2 border-b border-border pb-3">
        <div className="min-w-0 flex-1 text-sm">
          {href ? (
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="break-all hover:text-primary"
            >
              {value}
            </a>
          ) : (
            <p className="wrap-break-word">{value}</p>
          )}
        </div>
        {copyable ? <CopyButton value={value} label={label} /> : null}
      </div>
    </div>
  );
}

function StatusDot({
  status,
  className,
}: {
  status: GoogleFreeAnalysisLeadStatus;
  className?: string;
}) {
  const label = getGoogleFreeAnalysisStatusLabel(status);
  return (
    <span
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-full",
        STATUS_DOT_CLASS[status],
        className,
      )}
      title={label}
      aria-label={label}
    />
  );
}

function StatusPicker({
  status,
  disabled,
  onChange,
  triggerClassName,
}: {
  status: GoogleFreeAnalysisLeadStatus;
  disabled?: boolean;
  onChange: (status: GoogleFreeAnalysisLeadStatus) => void;
  triggerClassName?: string;
}) {
  return (
    <Select
      value={status}
      disabled={disabled}
      onValueChange={(value) => onChange(value as GoogleFreeAnalysisLeadStatus)}
    >
      <SelectTrigger
        className={cn(
          "size-8 justify-center border-0 bg-transparent p-0 shadow-none [&_svg]:hidden",
          triggerClassName,
        )}
        aria-label="Статус"
      >
        <StatusDot status={status} />
        <span className="sr-only">{getGoogleFreeAnalysisStatusLabel(status)}</span>
      </SelectTrigger>
      <SelectContent>
        {GOOGLE_FREE_ANALYSIS_STATUS_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <span className="flex items-center gap-2">
              <StatusDot status={option.value} />
              {option.label}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function StatusActionButtons({
  status,
  disabled,
  onChange,
}: {
  status: GoogleFreeAnalysisLeadStatus;
  disabled?: boolean;
  onChange: (status: GoogleFreeAnalysisLeadStatus) => void;
}) {
  return (
    <>
      {status !== "pending" ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="w-full justify-start"
          disabled={disabled}
          onClick={() => onChange("pending")}
        >
          <RotateCcw className="mr-2 h-4 w-4 text-red-500" />
          Чака видео
        </Button>
      ) : null}
      {status !== "in_progress" ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full justify-start"
          disabled={disabled}
          onClick={() => onChange("in_progress")}
        >
          <CircleDot className="mr-2 h-4 w-4 text-amber-500" />
          В прогрес
        </Button>
      ) : null}
      {status !== "done" ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full justify-start"
          disabled={disabled}
          onClick={() => onChange("done")}
        >
          <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-500" />
          Готов
        </Button>
      ) : null}
    </>
  );
}

function buildLeadManualBookingHref(lead: GoogleFreeAnalysisLeadRow) {
  const parts = ["От безплатен Google анализ"];
  if (lead.company.trim()) parts.push(`Фирма: ${lead.company.trim()}`);
  if (lead.website.trim()) parts.push(`Сайт: ${lead.website.trim()}`);
  if (lead.googleMapsUrl.trim()) {
    parts.push(`Google Maps: ${lead.googleMapsUrl.trim()}`);
  }
  if (lead.urgency.trim()) {
    parts.push(`Спешност: ${getGoogleFreeAnalysisUrgencyLabel(lead.urgency)}`);
  }
  if (lead.businessProfile?.trim()) {
    parts.push(`${googleFreeAnalysisAdminFields.businessProfile}: ${lead.businessProfile.trim()}`);
  }
  if (lead.technicalKnowledge?.trim()) {
    parts.push(
      `${googleFreeAnalysisAdminFields.technicalKnowledge}: ${lead.technicalKnowledge.trim()}`,
    );
  }
  if (lead.purpose?.trim()) {
    parts.push(`${googleFreeAnalysisAdminFields.purpose}: ${lead.purpose.trim()}`);
  }
  if (lead.notes?.trim()) parts.push(lead.notes.trim());

  return buildManualBookingHref({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    notes: parts.join("\n\n"),
  });
}

export default function GoogleFreeAnalysisLeadsTable({
  initialLeads,
  apiBasePath = "/api/admin/google-free-analysis",
  landingPagePath = GOOGLE_FREE_ANALYSIS_PAGE_PATH,
}: {
  initialLeads: GoogleFreeAnalysisLeadRow[];
  /** Admin API prefix for status/notes updates. */
  apiBasePath?: string;
  /** Public landing page shown in the detail sheet. */
  landingPagePath?: string;
}) {
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [sortByDate, setSortByDate] = useState<"newest" | "oldest">("newest");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savingNotesId, setSavingNotesId] = useState<string | null>(null);
  const [sendingEmail, setSendingEmail] = useState<"send" | "test" | null>(null);
  const [greetingName, setGreetingName] = useState("");
  const [clipUrl, setClipUrl] = useState("");
  const [emailTemplate, setEmailTemplate] =
    useState<PromisedAnalysisEmailTemplate>("consultation");
  const [notesDraft, setNotesDraft] = useState("");
  const [businessProfileDraft, setBusinessProfileDraft] = useState("");
  const [technicalKnowledgeDraft, setTechnicalKnowledgeDraft] = useState("");
  const [purposeDraft, setPurposeDraft] = useState("");
  const [savingProfileId, setSavingProfileId] = useState<string | null>(null);

  const selectedLead = useMemo(
    () => leads.find((lead) => lead.id === selectedLeadId) ?? null,
    [leads, selectedLeadId],
  );

  const notesDirty =
    selectedLead != null && notesDraft.trim() !== (selectedLead.notes ?? "").trim();

  const profileDirty =
    selectedLead != null &&
    (businessProfileDraft.trim() !== (selectedLead.businessProfile ?? "").trim() ||
      technicalKnowledgeDraft.trim() !== (selectedLead.technicalKnowledge ?? "").trim() ||
      purposeDraft.trim() !== (selectedLead.purpose ?? "").trim());

  useEffect(() => {
    if (!selectedLeadId) {
      setGreetingName("");
      setClipUrl("");
      setEmailTemplate("consultation");
      setNotesDraft("");
      setBusinessProfileDraft("");
      setTechnicalKnowledgeDraft("");
      setPurposeDraft("");
      return;
    }
    const lead = leads.find((item) => item.id === selectedLeadId);
    if (!lead) return;
    setGreetingName(lead.name);
    setClipUrl("");
    setEmailTemplate("consultation");
    setNotesDraft(lead.notes ?? "");
    setBusinessProfileDraft(lead.businessProfile ?? "");
    setTechnicalKnowledgeDraft(lead.technicalKnowledge ?? "");
    setPurposeDraft(lead.purpose ?? "");
    // Only reset when opening a different lead, not on status updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLeadId]);

  const statusCounts = useMemo(() => {
    return {
      pending: leads.filter((lead) => lead.status === "pending").length,
      in_progress: leads.filter((lead) => lead.status === "in_progress").length,
      done: leads.filter((lead) => lead.status === "done").length,
    };
  }, [leads]);

  const visibleLeads = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const filtered = leads.filter((lead) => {
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      if (!normalizedSearch) return true;
      return (
        lead.email.toLowerCase().includes(normalizedSearch) ||
        lead.name.toLowerCase().includes(normalizedSearch) ||
        lead.company.toLowerCase().includes(normalizedSearch)
      );
    });

    return filtered.sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return sortByDate === "newest" ? bTime - aTime : aTime - bTime;
    });
  }, [leads, search, sortByDate, statusFilter]);

  const onStatusChange = useCallback(
    async (id: string, status: GoogleFreeAnalysisLeadStatus) => {
      setSavingId(id);
      try {
        const res = await fetch(`${apiBasePath}/${id}/status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error("Status update failed");

        const data = (await res.json()) as { lead?: GoogleFreeAnalysisLeadRow };
        if (!data.lead) return;

        setLeads((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, status: data.lead!.status, notes: data.lead!.notes }
              : item,
          ),
        );
        toast.success(STATUS_CHANGE_TOAST[status]);
      } catch {
        toast.error("Неуспешна промяна на статуса");
      } finally {
        setSavingId(null);
      }
    },
    [apiBasePath],
  );

  const onSaveNotes = useCallback(async (id: string, notes: string) => {
    setSavingNotesId(id);
    try {
      const res = await fetch(`${apiBasePath}/${id}/notes`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notes.trim() ? notes.trim() : null }),
      });
      if (!res.ok) throw new Error("Notes update failed");

      const data = (await res.json()) as { lead?: GoogleFreeAnalysisLeadRow };
      if (!data.lead) return;

      setLeads((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, notes: data.lead!.notes } : item,
        ),
      );
      setNotesDraft(data.lead.notes ?? "");
      toast.success(googleFreeAnalysisAdminFields.notesSaved);
    } catch {
      toast.error(googleFreeAnalysisAdminFields.notesSaveError);
    } finally {
      setSavingNotesId(null);
    }
  }, [apiBasePath]);

  const onSaveProfile = useCallback(
    async (id: string) => {
      setSavingProfileId(id);
      try {
        const res = await fetch(`${apiBasePath}/${id}/profile`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            businessProfile: businessProfileDraft.trim() ? businessProfileDraft.trim() : null,
            technicalKnowledge: technicalKnowledgeDraft.trim()
              ? technicalKnowledgeDraft.trim()
              : null,
            purpose: purposeDraft.trim() ? purposeDraft.trim() : null,
          }),
        });
        if (!res.ok) throw new Error("Profile update failed");

        const data = (await res.json()) as { lead?: GoogleFreeAnalysisLeadRow };
        if (!data.lead) return;

        setLeads((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  businessProfile: data.lead!.businessProfile,
                  technicalKnowledge: data.lead!.technicalKnowledge,
                  purpose: data.lead!.purpose,
                }
              : item,
          ),
        );
        setBusinessProfileDraft(data.lead.businessProfile ?? "");
        setTechnicalKnowledgeDraft(data.lead.technicalKnowledge ?? "");
        setPurposeDraft(data.lead.purpose ?? "");
        toast.success(googleFreeAnalysisAdminFields.profileSaved);
      } catch {
        toast.error(googleFreeAnalysisAdminFields.profileSaveError);
      } finally {
        setSavingProfileId(null);
      }
    },
    [apiBasePath, businessProfileDraft, purposeDraft, technicalKnowledgeDraft],
  );

  const onSendAnalysisEmail = useCallback(
    async (options: { test: boolean }) => {
      if (!selectedLead) return;

      const youtubeUrl = clipUrl.trim();
      if (!youtubeUrl) {
        toast.error("Добави линк към YouTube клипа");
        return;
      }

      setSendingEmail(options.test ? "test" : "send");
      try {
        const res = await fetch(
          `${apiBasePath}/${selectedLead.id}/send-analysis-email`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              youtubeUrl,
              greetingName: greetingName.trim() || selectedLead.name,
              template: emailTemplate,
              test: options.test,
            }),
          },
        );
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          to?: string;
        } | null;
        if (!res.ok) {
          throw new Error(data?.error || "Неуспешно изпращане");
        }

        if (options.test) {
          toast.success(`Тестовият имейл е изпратен до ${PROMISED_ANALYSIS_TEST_INBOX}`);
        } else {
          toast.success(`Имейлът е изпратен до ${data?.to || selectedLead.email}`);
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Неуспешно изпращане на имейла",
        );
      } finally {
        setSendingEmail(null);
      }
    },
    [apiBasePath, clipUrl, emailTemplate, greetingName, selectedLead],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Търсене по име, имейл или фирма..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="pl-10"
          />
        </div>

        <Select
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as StatusFilter)}
        >
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Филтър статус" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">
              Чака видео ({statusCounts.pending})
            </SelectItem>
            <SelectItem value="in_progress">
              В прогрес ({statusCounts.in_progress})
            </SelectItem>
            <SelectItem value="done">Готов ({statusCounts.done})</SelectItem>
            <SelectItem value="all">Всички</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={sortByDate}
          onValueChange={(value) => setSortByDate(value as "newest" | "oldest")}
        >
          <SelectTrigger className="w-full sm:w-44">
            <ArrowDownUp className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Сортиране" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Дата: най-нови</SelectItem>
            <SelectItem value="oldest">Дата: най-стари</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {visibleLeads.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">Няма намерени заявки</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] table-fixed">
            <colgroup>
              <col className="w-[24%]" />
              <col className="w-[18%]" />
              <col className="w-[12%]" />
              <col className="w-[8%]" />
              <col className="w-[14%]" />
              <col className="w-[24%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Клиент
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  {googleFreeAnalysisFormFields.company}
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Срок
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Статус
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Записан на
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-border/60 last:border-0">
                  <td className="max-w-0 px-4 py-3 align-middle">
                    <div className="truncate font-medium" title={lead.name}>
                      {lead.name}
                    </div>
                    <div
                      className="truncate text-sm text-muted-foreground"
                      title={lead.email}
                    >
                      {lead.email}
                    </div>
                  </td>
                  <td className="max-w-0 px-4 py-3 align-middle text-sm">
                    <div className="truncate" title={lead.company}>
                      {lead.company}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-middle text-sm">
                    <Badge variant="secondary" className="max-w-full truncate">
                      {getGoogleFreeAnalysisUrgencyLabel(lead.urgency)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 align-middle text-sm">
                    <StatusPicker
                      status={lead.status}
                      disabled={savingId === lead.id}
                      onChange={(status) => void onStatusChange(lead.id, status)}
                    />
                  </td>
                  <td className="px-4 py-3 align-middle whitespace-nowrap text-sm text-muted-foreground">
                    {formatBgDate(lead.createdAt)}
                  </td>
                  <td className="px-4 py-3 align-middle text-sm">
                    <div className="flex w-full flex-col items-stretch gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => setSelectedLeadId(lead.id)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Детайли
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        className="w-full justify-start"
                        asChild
                      >
                        <Link href={buildLeadManualBookingHref(lead)}>
                          <CalendarPlus className="mr-2 h-4 w-4" />
                          Ръчна резервация
                        </Link>
                      </Button>
                      <StatusActionButtons
                        status={lead.status}
                        disabled={savingId === lead.id}
                        onChange={(nextStatus) =>
                          void onStatusChange(lead.id, nextStatus)
                        }
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Sheet
        open={Boolean(selectedLead)}
        onOpenChange={(open) => !open && setSelectedLeadId(null)}
      >
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
        >
          {!selectedLead ? null : (
            <>
              <SheetHeader className="shrink-0 space-y-1 border-b border-border px-6 py-5 pr-12 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <SheetTitle className="text-xl">Заявка за Google анализ</SheetTitle>
                  <StatusPicker
                    status={selectedLead.status}
                    disabled={savingId === selectedLead.id}
                    onChange={(status) =>
                      void onStatusChange(selectedLead.id, status)
                    }
                  />
                </div>
                <SheetDescription>
                  {selectedLead.name} · записана на {formatBgDate(selectedLead.createdAt)}
                </SheetDescription>
              </SheetHeader>

              <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">
                <div className="space-y-2">
                  <Label htmlFor="lead-greeting-name" className="text-sm font-medium">
                    {googleFreeAnalysisFormFields.name}
                  </Label>
                  <div className="flex items-start gap-2 border-b border-border pb-3">
                    <Input
                      id="lead-greeting-name"
                      value={greetingName}
                      onChange={(event) => setGreetingName(event.target.value)}
                      placeholder={selectedLead.name}
                      className="min-w-0 flex-1"
                    />
                    <CopyButton value={greetingName || selectedLead.name} label="Име" />
                  </div>
                </div>

                <FormAnswer
                  label={googleFreeAnalysisFormFields.email}
                  value={selectedLead.email}
                  href={`mailto:${selectedLead.email}`}
                  copyable
                />

                <div className="space-y-3 rounded-xl border border-border bg-muted/20 p-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">Изпрати анализа по имейл</p>
                    <p className="text-xs text-muted-foreground">
                      Заглавие: <span className="font-medium text-foreground">{PROMISED_ANALYSIS_EMAIL_SUBJECT}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Красив HTML шаблон като при 3-те безплатни съвета. Ти добавяш YouTube линка.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-clip-url" className="text-sm font-medium">
                      Линк към YouTube клипа
                    </Label>
                    <Input
                      id="lead-clip-url"
                      type="url"
                      value={clipUrl}
                      onChange={(event) => setClipUrl(event.target.value)}
                      placeholder="https://youtube.com/..."
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium leading-none">Шаблон</p>
                    <div className="grid gap-2">
                      {PROMISED_ANALYSIS_TEMPLATE_OPTIONS.map((option) => {
                        const isSelected = emailTemplate === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setEmailTemplate(option.value)}
                            className={cn(
                              "rounded-xl border px-3 py-2.5 text-left transition-colors",
                              isSelected
                                ? "border-accent bg-accent/10"
                                : "border-border bg-background hover:bg-muted/40",
                            )}
                          >
                            <span className="block text-sm font-medium">{option.label}</span>
                            <span className="mt-0.5 block text-xs text-muted-foreground">
                              {option.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Button
                      type="button"
                      className="w-full"
                      disabled={sendingEmail !== null || !clipUrl.trim()}
                      onClick={() => void onSendAnalysisEmail({ test: false })}
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      {sendingEmail === "send" ? "Изпращане..." : "Изпрати имейл"}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      className="w-full"
                      disabled={sendingEmail !== null || !clipUrl.trim()}
                      onClick={() => void onSendAnalysisEmail({ test: true })}
                    >
                      <FlaskConical className="mr-2 h-4 w-4" />
                      {sendingEmail === "test" ? "Изпращане..." : "Test email"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Test email праща същите данни до {PROMISED_ANALYSIS_TEST_INBOX}.
                  </p>
                </div>

                <FormAnswer
                  label={googleFreeAnalysisFormFields.phone}
                  value={selectedLead.phone}
                  href={`tel:${selectedLead.phone.replace(/\s+/g, "")}`}
                  copyable
                />
                <FormAnswer
                  label={googleFreeAnalysisFormFields.website}
                  value={selectedLead.website.trim() || "Няма"}
                  href={
                    selectedLead.website.trim()
                      ? toHref(selectedLead.website)
                      : undefined
                  }
                  copyable={Boolean(selectedLead.website.trim())}
                />
                <FormAnswer
                  label={googleFreeAnalysisFormFields.company}
                  value={selectedLead.company}
                  copyable
                />
                <div className="space-y-3">
                  <p className="text-sm font-medium leading-none">
                    {googleFreeAnalysisFormFields.urgency}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {GOOGLE_FREE_ANALYSIS_URGENCY_OPTIONS.map((option) => {
                      const isSelected = selectedLead.urgency === option.value;
                      return (
                        <div
                          key={option.value}
                          className={cn(
                            "rounded-full border px-4 py-3 text-center text-sm font-medium",
                            isSelected
                              ? "border-accent bg-accent/10 text-foreground"
                              : "border-border bg-muted/20 text-muted-foreground",
                          )}
                        >
                          {option.label}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="lead-business-profile" className="text-sm font-medium">
                      {googleFreeAnalysisAdminFields.businessProfile}
                    </Label>
                    <Textarea
                      id="lead-business-profile"
                      value={businessProfileDraft}
                      onChange={(event) => setBusinessProfileDraft(event.target.value)}
                      placeholder={googleFreeAnalysisAdminFields.businessProfilePlaceholder}
                      className="min-h-24"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-technical-knowledge" className="text-sm font-medium">
                      {googleFreeAnalysisAdminFields.technicalKnowledge}
                    </Label>
                    <Textarea
                      id="lead-technical-knowledge"
                      value={technicalKnowledgeDraft}
                      onChange={(event) => setTechnicalKnowledgeDraft(event.target.value)}
                      placeholder={googleFreeAnalysisAdminFields.technicalKnowledgePlaceholder}
                      className="min-h-24"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead-purpose" className="text-sm font-medium">
                      {googleFreeAnalysisAdminFields.purpose}
                    </Label>
                    <Textarea
                      id="lead-purpose"
                      value={purposeDraft}
                      onChange={(event) => setPurposeDraft(event.target.value)}
                      placeholder={googleFreeAnalysisAdminFields.purposePlaceholder}
                      className="min-h-24"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full"
                    disabled={savingProfileId === selectedLead.id || !profileDirty}
                    onClick={() => void onSaveProfile(selectedLead.id)}
                  >
                    {savingProfileId === selectedLead.id
                      ? googleFreeAnalysisAdminFields.saving
                      : googleFreeAnalysisAdminFields.saveProfile}
                  </Button>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="lead-notes" className="text-sm font-medium">
                      {googleFreeAnalysisAdminFields.notes}
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      {googleFreeAnalysisAdminFields.notesHint}
                    </p>
                  </div>
                  <Textarea
                    id="lead-notes"
                    value={notesDraft}
                    onChange={(event) => setNotesDraft(event.target.value)}
                    placeholder={googleFreeAnalysisAdminFields.notesPlaceholder}
                    className="min-h-28"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full"
                    disabled={savingNotesId === selectedLead.id || !notesDirty}
                    onClick={() => void onSaveNotes(selectedLead.id, notesDraft)}
                  >
                    {savingNotesId === selectedLead.id
                      ? googleFreeAnalysisAdminFields.saving
                      : googleFreeAnalysisAdminFields.saveNotes}
                  </Button>
                </div>

                <section className="space-y-2 border-t border-border pt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Метаданни
                  </h3>
                  <dl className="grid gap-2 text-xs text-muted-foreground">
                    <div className="flex items-start justify-between gap-3">
                      <dt>ID</dt>
                      <dd className="break-all text-right font-mono text-foreground/80">
                        {selectedLead.id}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <dt>Източник</dt>
                      <dd className="text-right text-foreground/80">{selectedLead.source}</dd>
                    </div>
                    {selectedLead.pagePath ? (
                      <div className="flex items-start justify-between gap-3">
                        <dt>Страница</dt>
                        <dd className="break-all text-right font-mono text-foreground/80">
                          {selectedLead.pagePath}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </section>
              </div>

              <SheetFooter className="shrink-0 flex-col gap-2 border-t border-border bg-background px-6 py-4 sm:flex-col sm:space-x-0">
                <Button asChild className="w-full">
                  <Link href={buildLeadManualBookingHref(selectedLead)}>
                    <CalendarPlus className="mr-2 h-4 w-4" />
                    Ръчна резервация
                  </Link>
                </Button>
                <StatusActionButtons
                  status={selectedLead.status}
                  disabled={savingId === selectedLead.id}
                  onChange={(nextStatus) =>
                    void onStatusChange(selectedLead.id, nextStatus)
                  }
                />
                <Button asChild variant="outline" className="w-full">
                  <Link href={landingPagePath} target="_blank" rel="noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Отвори формата
                  </Link>
                </Button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
