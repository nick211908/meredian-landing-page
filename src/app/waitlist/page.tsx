"use client";

import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { addToWaitlist } from "@/actions/waitlist";
import { CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData();
    formData.append("email", email);
    
    const result = await addToWaitlist(formData);
    
    if (result.success) {
      setStatus("success");
      setMessage(result.message || "Success! We'll notify you as soon as your account is ready.");
    } else {
      setStatus("error");
      setMessage(result.error || "Something went wrong.");
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <Navbar />
      <main className="flex-grow flex items-center justify-center px-6 py-24">
        <div className="max-w-md w-full">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-stone-600 hover:text-emerald-600 mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to home
          </Link>
          
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Join the Waitlist</h1>
            <p className="mt-4 text-lg text-stone-600">
              We're currently in private beta. Join the list to get early access and a 7-day free trial.
            </p>
          </div>

          {status === "success" ? (
            <div className="rounded-2xl bg-emerald-50 p-8 text-center border border-emerald-100 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-stone-900 mb-2">You're on the list!</h2>
              <p className="text-stone-600">{message}</p>
              <button 
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-semibold text-emerald-600 hover:text-emerald-500"
              >
                Add another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-stone-900">
                  Business Email
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-full border-0 py-3 px-6 text-stone-900 shadow-sm ring-1 ring-inset ring-stone-300 placeholder:text-stone-400 focus:ring-2 focus:ring-inset focus:ring-emerald-600 sm:text-sm sm:leading-6 outline-none transition-all"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              {status === "error" && (
                <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">{message}</p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Claim Early Access"
                )}
              </button>
              
              <p className="text-center text-xs text-stone-500 mt-6">
                No credit card required. Private beta access is granted weekly.
              </p>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
