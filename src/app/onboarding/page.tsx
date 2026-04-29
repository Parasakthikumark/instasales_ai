"use client";

import { useRouter } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { GradientButton } from "@/components/shared/GradientButton";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ArrowRight, ArrowLeft, Check, Sparkles, Zap } from "lucide-react";
import { CREATOR_TYPES, GOALS } from "@/lib/constants";
import { toast } from "sonner";

const steps = ["Connect Instagram", "Creator Type", "Your Goal", "AI Persona", "First Automation", "All Set!"];

export default function OnboardingPage() {
  const router = useRouter();
  const { currentStep, totalSteps, formData, next, prev, setFormData } = useOnboardingStore();

  const handleComplete = () => { toast.success("You're all set!"); router.push("/dashboard"); };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-insta-orange to-insta-pink flex items-center justify-center mx-auto mb-6"><Camera className="w-10 h-10 text-white" /></div>
            <h2 className="text-2xl font-bold mb-3">Connect your Instagram</h2>
            <p className="text-dark-muted mb-8 max-w-md mx-auto">Link your Instagram account to start automating your DMs. We use the official Meta API.</p>
            <GradientButton onClick={() => { setFormData({ instagram_connected: true }); next(); }} size="lg">
              <Camera className="w-5 h-5" /> Connect Instagram <ArrowRight className="w-5 h-5" />
            </GradientButton>
          </div>
        );
      case 1:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-3 text-center">What type of creator are you?</h2>
            <p className="text-dark-muted mb-8 text-center">This helps us personalize your experience.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
              {CREATOR_TYPES.map((type) => (
                <button key={type.id} onClick={() => setFormData({ creator_type: type.id })} className={`p-4 rounded-xl border text-center transition-all ${formData.creator_type === type.id ? "border-insta-pink bg-insta-pink/10" : "border-dark-border bg-dark-card hover:border-dark-border-hover"}`}>
                  <div className="text-2xl mb-2">{type.icon}</div>
                  <div className="text-sm font-medium text-white">{type.label}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-3 text-center">What&apos;s your primary goal?</h2>
            <p className="text-dark-muted mb-8 text-center">We&apos;ll optimize your setup for this.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
              {GOALS.map((goal) => (
                <button key={goal.id} onClick={() => setFormData({ goal: goal.id })} className={`p-4 rounded-xl border text-center transition-all ${formData.goal === goal.id ? "border-insta-pink bg-insta-pink/10" : "border-dark-border bg-dark-card hover:border-dark-border-hover"}`}>
                  <div className="text-2xl mb-2">{goal.icon}</div>
                  <div className="text-sm font-medium text-white">{goal.label}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <h2 className="text-2xl font-bold mb-3 text-center">Choose your AI persona</h2>
            <p className="text-dark-muted mb-8 text-center">How should your AI assistant sound?</p>
            <div className="grid gap-4 max-w-md mx-auto">
              {[{ id: "friendly", label: "Friendly & Casual", desc: "Warm, approachable, uses emojis", emoji: "😊" }, { id: "professional", label: "Professional", desc: "Polished, formal, business-like", emoji: "💼" }, { id: "witty", label: "Witty & Fun", desc: "Humorous, engaging, playful", emoji: "✨" }].map((p) => (
                <button key={p.id} onClick={() => setFormData({ ai_persona: p.id })} className={`p-4 rounded-xl border text-left transition-all flex items-center gap-4 ${formData.ai_persona === p.id ? "border-insta-pink bg-insta-pink/10" : "border-dark-border bg-dark-card hover:border-dark-border-hover"}`}>
                  <span className="text-2xl">{p.emoji}</span>
                  <div><div className="font-medium text-white">{p.label}</div><div className="text-sm text-dark-muted">{p.desc}</div></div>
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-3 text-center">Create your first automation</h2>
            <p className="text-dark-muted mb-8 text-center">Set a keyword that triggers an automatic DM.</p>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-dark-muted mb-1.5 block">Trigger Keyword</label>
                <input type="text" value={formData.first_keyword} onChange={(e) => setFormData({ first_keyword: e.target.value })} placeholder="e.g. PLAN, PRICE, LINK" className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none transition-all" />
              </div>
              <div>
                <label className="text-sm text-dark-muted mb-1.5 block">Auto DM Message</label>
                <textarea value={formData.first_dm_message} onChange={(e) => setFormData({ first_dm_message: e.target.value })} placeholder="Hey! Thanks for your interest. Here's what I have for you..." rows={4} className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-white placeholder:text-dark-muted-foreground focus:border-insta-pink outline-none transition-all resize-none" />
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6"><Check className="w-10 h-10 text-white" /></div>
            <h2 className="text-2xl font-bold mb-3">You&apos;re all set! 🎉</h2>
            <p className="text-dark-muted mb-8 max-w-md mx-auto">Your automation is live. Head to your dashboard to see leads flowing in.</p>
            <GradientButton onClick={handleComplete} size="lg"><Sparkles className="w-5 h-5" /> Go to Dashboard <ArrowRight className="w-5 h-5" /></GradientButton>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="p-6"><Logo /></div>

      {/* Progress bar */}
      <div className="max-w-2xl mx-auto w-full px-4 mb-8">
        <div className="flex items-center gap-2 mb-2">
          {steps.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full transition-all duration-500 ${i <= currentStep ? "gradient-primary" : "bg-dark-border"}`} />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-dark-muted">
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{steps[currentStep]}</span>
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center px-4 pb-24">
        <AnimatePresence mode="wait">
          <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="w-full max-w-2xl">
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      {currentStep < 5 && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-dark-border bg-dark-bg/80 backdrop-blur-xl p-4">
          <div className="max-w-2xl mx-auto flex justify-between">
            <GradientButton variant="ghost" onClick={prev} disabled={currentStep === 0}><ArrowLeft className="w-4 h-4" /> Back</GradientButton>
            <GradientButton onClick={next} disabled={currentStep === 1 && !formData.creator_type}>Next <ArrowRight className="w-4 h-4" /></GradientButton>
          </div>
        </div>
      )}
    </div>
  );
}
