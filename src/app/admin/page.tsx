"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

interface Inquiry {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classLevel: string;
  subjects: string[];
  createdAt: string;
}

interface FeedbackItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  approved: boolean;
  createdAt: string;
}

type Tab = "admissions" | "feedback";

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("admissions");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  const fetchInquiries = useCallback(async () => {
    const res = await fetch("/api/admissions");
    if (res.status === 401) {
      router.push("/admin/login");
      return false;
    }
    if (!res.ok) throw new Error("Failed to fetch inquiries");
    setInquiries(await res.json());
    return true;
  }, [router]);

  const fetchFeedback = useCallback(async () => {
    const res = await fetch("/api/feedback?all=true");
    if (res.status === 401) {
      router.push("/admin/login");
      return false;
    }
    if (!res.ok) throw new Error("Failed to fetch feedback");
    setFeedbackList(await res.json());
    return true;
  }, [router]);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      await Promise.all([fetchInquiries(), fetchFeedback()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setIsLoading(false);
    }
  }, [fetchInquiries, fetchFeedback]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    const res = await fetch(`/api/admissions/${id}`, { method: "DELETE" });
    if (res.ok) setInquiries((prev) => prev.filter((i) => i.id !== id));
  };

  const handleApproveFeedback = async (id: string) => {
    const res = await fetch(`/api/feedback/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: true }),
    });
    if (res.ok) {
      setFeedbackList((prev) =>
        prev.map((f) => (f.id === id ? { ...f, approved: true } : f))
      );
    }
  };

  const handleDeleteFeedback = async (id: string) => {
    if (!confirm("Delete this feedback?")) return;
    const res = await fetch(`/api/feedback/${id}`, { method: "DELETE" });
    if (res.ok) setFeedbackList((prev) => prev.filter((f) => f.id !== id));
  };

  const handleExport = () => {
    window.open("/api/admissions/export", "_blank");
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    );
  }

  const pendingFeedback = feedbackList.filter((f) => !f.approved).length;

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-navy-light">
        <div className="container-custom px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted">
              {inquiries.length} inquiries · {feedbackList.length} feedback
              {pendingFeedback > 0 && (
                <span className="text-yellow-400"> · {pendingFeedback} pending</span>
              )}
            </p>
          </div>
          <div className="flex gap-3">
            {tab === "admissions" && (
              <Button onClick={handleExport} variant="secondary" size="sm">
                Export Excel
              </Button>
            )}
            <Button onClick={handleLogout} variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>

        <div className="container-custom px-4 flex gap-2 pb-0">
          {(["admissions", "feedback"] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors capitalize ${
                tab === t
                  ? "bg-navy text-sky border border-border border-b-0"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {t}
              {t === "feedback" && pendingFeedback > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-yellow-400/20 text-yellow-400 text-xs">
                  {pendingFeedback}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      <main className="container-custom px-4 py-8">
        {error && <p className="text-red-400 text-center mb-6">{error}</p>}

        {tab === "admissions" && (
          <>
            {inquiries.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <p className="text-muted">No admission inquiries yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inquiry) => (
                  <div key={inquiry.id} className="glass-card rounded-xl p-5 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                        <div>
                          <p className="text-muted text-xs">Student</p>
                          <p className="font-medium">{inquiry.studentName}</p>
                        </div>
                        <div>
                          <p className="text-muted text-xs">Parent</p>
                          <p className="font-medium">{inquiry.parentName}</p>
                        </div>
                        <div>
                          <p className="text-muted text-xs">Class</p>
                          <p className="font-medium">{inquiry.classLevel}</p>
                        </div>
                        <div>
                          <p className="text-muted text-xs">Phone</p>
                          <a href={`tel:${inquiry.phone}`} className="font-medium text-sky hover:underline">
                            {inquiry.phone}
                          </a>
                        </div>
                        <div>
                          <p className="text-muted text-xs">Email</p>
                          <a href={`mailto:${inquiry.email}`} className="font-medium text-sky hover:underline">
                            {inquiry.email}
                          </a>
                        </div>
                        <div>
                          <p className="text-muted text-xs">Submitted</p>
                          <p className="font-medium">
                            {new Date(inquiry.createdAt).toLocaleString("en-IN", {
                              timeZone: "Asia/Kolkata",
                            })}
                          </p>
                        </div>
                        <div className="sm:col-span-2 lg:col-span-3">
                          <p className="text-muted text-xs">Subjects</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {inquiry.subjects.map((subject) => (
                              <span key={subject} className="px-2 py-1 rounded-lg bg-sky/10 text-sky text-xs">
                                {subject}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleDeleteInquiry(inquiry.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 shrink-0"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab === "feedback" && (
          <>
            {feedbackList.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <p className="text-muted">No feedback submitted yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {feedbackList.map((item) => (
                  <div key={item.id} className="glass-card rounded-xl p-5 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <p className="font-semibold text-foreground">{item.name}</p>
                          <span className="text-xs text-muted">{item.role}</span>
                          {!item.approved && (
                            <span className="px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-400 text-xs">
                              Pending
                            </span>
                          )}
                          {item.approved && (
                            <span className="px-2 py-0.5 rounded-full bg-green-400/20 text-green-400 text-xs">
                              Published
                            </span>
                          )}
                        </div>
                        <div className="flex gap-0.5 mb-2">
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <span key={i} className="text-yellow-400 text-sm">★</span>
                          ))}
                        </div>
                        <p className="text-sm text-muted mb-2">&ldquo;{item.content}&rdquo;</p>
                        <p className="text-xs text-muted">
                          {new Date(item.createdAt).toLocaleString("en-IN", {
                            timeZone: "Asia/Kolkata",
                          })}
                        </p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {!item.approved && (
                          <Button
                            onClick={() => handleApproveFeedback(item.id)}
                            variant="secondary"
                            size="sm"
                          >
                            Approve
                          </Button>
                        )}
                        <Button
                          onClick={() => handleDeleteFeedback(item.id)}
                          variant="ghost"
                          size="sm"
                          className="text-red-400 hover:text-red-300"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
