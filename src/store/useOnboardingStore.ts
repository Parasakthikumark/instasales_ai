import { create } from "zustand";

interface OnboardingState {
  currentStep: number;
  totalSteps: number;
  formData: {
    instagram_connected: boolean;
    creator_type: string;
    goal: string;
    ai_persona: string;
    first_keyword: string;
    first_dm_message: string;
  };
  next: () => void;
  prev: () => void;
  goTo: (step: number) => void;
  setFormData: (data: Partial<OnboardingState["formData"]>) => void;
  reset: () => void;
}

const initialFormData = {
  instagram_connected: false,
  creator_type: "",
  goal: "",
  ai_persona: "friendly",
  first_keyword: "",
  first_dm_message: "",
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  currentStep: 0,
  totalSteps: 6,
  formData: { ...initialFormData },

  next: () =>
    set((state) => ({
      currentStep: Math.min(state.currentStep + 1, state.totalSteps - 1),
    })),

  prev: () =>
    set((state) => ({
      currentStep: Math.max(state.currentStep - 1, 0),
    })),

  goTo: (step) => set({ currentStep: step }),

  setFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),

  reset: () => set({ currentStep: 0, formData: { ...initialFormData } }),
}));
