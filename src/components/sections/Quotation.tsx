"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  SYSTEM_OPTIONS,
  quotationRequestSchema,
  type SystemOptionId,
} from "@/lib/quotation";

export function Quotation() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [selected, setSelected] = useState<SystemOptionId[]>([]);
  const [tellUsMore, setTellUsMore] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    systems?: string;
    form?: string;
  }>({});

  const toggleSystem = (id: SystemOptionId) => {
    setSelected((prev) => {
      const next = prev.includes(id)
        ? prev.filter((s) => s !== id)
        : [...prev, id];
      if (next.length === 0) setTellUsMore("");
      return next;
    });
    setErrors((e) => ({ ...e, systems: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});

    const payload = {
      email,
      contactNumber,
      systems: selected,
      tellUsMore: selected.length > 0 ? tellUsMore : undefined,
      website: "",
    };

    const parsed = quotationRequestSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "email") fieldErrors.email = issue.message;
        if (key === "systems") fieldErrors.systems = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/quotation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };

      if (!res.ok) {
        setErrors({ form: data.error ?? "Something went wrong. Please try again." });
        return;
      }

      toast({
        title: "Request sent",
        description:
          "Thank you! Our team will review your quotation request and get back to you soon.",
      });
      setEmail("");
      setContactNumber("");
      setSelected([]);
      setTellUsMore("");
    } catch {
      setErrors({
        form: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="quotation"
      className="scroll-mt-16 border-t border-gray-100 bg-white px-4 py-16 sm:scroll-mt-20 sm:px-6 sm:py-20 md:py-24"
    >
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Get a quote
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Tell us what you need
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-gray-600 sm:text-lg">
            Choose the systems you are interested in, share your email, and we
            will send your request to the PetroCoreX team.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-gray-50/80 p-6 shadow-sm sm:rounded-[32px] sm:p-8 md:p-10"
        >
          <fieldset className="space-y-3">
            <legend className="text-base font-semibold text-gray-900">
              Desired system <span className="text-destructive">*</span>
            </legend>
            <p className="text-sm text-gray-500">Select all that apply.</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SYSTEM_OPTIONS.map((option) => {
                const checked = selected.includes(option.id);
                return (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 transition-colors ${
                      checked
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleSystem(option.id)}
                      className="mt-0.5"
                    />
                    <span className="text-sm font-medium leading-snug text-gray-800">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.systems && (
              <p className="text-sm text-destructive">{errors.systems}</p>
            )}

            <AnimatePresence>
              {selected.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden pt-2"
                >
                  <div className="space-y-2 rounded-xl border border-primary/20 bg-white p-4">
                    <Label htmlFor="quotation-details">
                      Tell us more about it{" "}
                      <span className="font-normal text-gray-500">
                        (optional)
                      </span>
                    </Label>
                    <Textarea
                      id="quotation-details"
                      placeholder="Share goals, features, timeline, or anything else that helps us quote accurately…"
                      value={tellUsMore}
                      onChange={(e) => setTellUsMore(e.target.value)}
                      rows={4}
                      className="resize-y bg-white"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="quotation-email">
                Email address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="quotation-email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((err) => ({ ...err, email: undefined }));
                }}
                className="bg-white"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="quotation-phone">
                Contact number{" "}
                <span className="font-normal text-gray-500">(optional)</span>
              </Label>
              <Input
                id="quotation-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+63 9XX XXX XXXX"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="bg-white"
              />
            </div>
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="pointer-events-none absolute h-0 w-0 opacity-0"
            aria-hidden
          />

          {errors.form && (
            <p className="mt-4 text-sm text-destructive">{errors.form}</p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-8 w-full border-0 bg-[#ffb800] py-6 text-base font-semibold text-gray-900 hover:bg-[#e6a600] sm:w-auto sm:px-10"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Sending…
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Submit quotation request
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
