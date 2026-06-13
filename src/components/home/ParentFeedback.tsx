"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { SITE_NAME } from "@/lib/constants";
import {
  validateFeedbackForm,
  hasValidationErrors,
  type FeedbackValidationErrors,
} from "@/lib/validation";

interface FeedbackItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  createdAt: string;
}

function StarRating({
  value,
  onChange,
  readonly = false,
}: {
  value: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
}) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`text-2xl transition-colors ${
            readonly ? "cursor-default" : "cursor-pointer hover:scale-110"
          } ${
            star <= (hover || value) ? "text-yellow-400" : "text-border"
          }`}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function FeedbackCard({ item }: { item: FeedbackItem }) {
  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
      <StarRating value={item.rating} readonly />
      <p className="text-muted text-sm leading-relaxed flex-1 my-4">
        &ldquo;{item.content}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky to-purple flex items-center justify-center text-navy font-bold">
          {item.name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">{item.name}</p>
          <p className="text-xs text-muted">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function ParentFeedback() {
  const [feedbackList, setFeedbackList] = useState<FeedbackItem[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Parent");
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState<FeedbackValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isLoadingList, setIsLoadingList] = useState(true);

  useEffect(() => {
    fetch("/api/feedback")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setFeedbackList(data);
      })
      .catch(() => {})
      .finally(() => setIsLoadingList(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const formData = { name, role, rating, content };
    const validationErrors = validateFeedbackForm(formData);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit feedback");
      }

      setIsSuccess(true);
      setName("");
      setRole("Parent");
      setRating(0);
      setContent("");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section-padding" id="feedback">
      <div className="container-custom px-4 md:px-6">
        <AnimatedSection>
          <SectionHeading
            title="Parent & Student Feedback"
            subtitle={`Share your experience with ${SITE_NAME}. Your feedback helps other families make informed decisions.`}
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <AnimatedSection>
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center"
              >
                <div className="text-5xl mb-4">🙏</div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Thank You!
                </h3>
                <p className="text-muted text-sm mb-6">
                  Your feedback has been submitted. It will appear on this page
                  once reviewed by our team.
                </p>
                <Button
                  onClick={() => setIsSuccess(false)}
                  variant="outline"
                  size="sm"
                >
                  Submit Another
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-lg font-semibold text-foreground mb-5">
                  Share Your Feedback
                </h3>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="feedbackName" className="block text-sm font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      id="feedbackName"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-sky"
                      placeholder="Enter your name"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="feedbackRole" className="block text-sm font-medium mb-2">
                      I am a *
                    </label>
                    <select
                      id="feedbackRole"
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value);
                        setErrors((prev) => ({ ...prev, role: undefined }));
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground focus:outline-none focus:border-sky"
                    >
                      <option value="Parent">Parent</option>
                      <option value="Student">Student</option>
                    </select>
                    {errors.role && (
                      <p className="text-red-400 text-xs mt-1">{errors.role}</p>
                    )}
                  </div>

                  <div>
                    <p className="block text-sm font-medium mb-2">Your Rating *</p>
                    <StarRating
                      value={rating}
                      onChange={(r) => {
                        setRating(r);
                        setErrors((prev) => ({ ...prev, rating: undefined }));
                      }}
                    />
                    {errors.rating && (
                      <p className="text-red-400 text-xs mt-1">{errors.rating}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="feedbackContent" className="block text-sm font-medium mb-2">
                      Your Feedback *
                    </label>
                    <textarea
                      id="feedbackContent"
                      value={content}
                      onChange={(e) => {
                        setContent(e.target.value);
                        setErrors((prev) => ({ ...prev, content: undefined }));
                      }}
                      rows={4}
                      maxLength={500}
                      className="w-full px-4 py-3 rounded-xl bg-navy border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-sky resize-none"
                      placeholder="Tell us about your experience..."
                    />
                    <p className="text-xs text-muted mt-1 text-right">
                      {content.length}/500
                    </p>
                    {errors.content && (
                      <p className="text-red-400 text-xs mt-1">{errors.content}</p>
                    )}
                  </div>
                </div>

                {submitError && (
                  <p className="text-red-400 text-sm mt-4 text-center">{submitError}</p>
                )}

                <Button
                  type="submit"
                  className="w-full mt-5"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Feedback"}
                </Button>
              </form>
            )}
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="h-full">
              <h3 className="text-lg font-semibold text-foreground mb-5">
                What Families Are Saying
              </h3>
              {isLoadingList ? (
                <p className="text-muted text-sm">Loading feedback...</p>
              ) : feedbackList.length === 0 ? (
                <div className="glass-card rounded-2xl p-8 text-center">
                  <p className="text-muted text-sm">
                    No feedback yet. Be the first to share your experience!
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                  {feedbackList.map((item) => (
                    <FeedbackCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
