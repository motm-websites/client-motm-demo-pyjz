import React, { createContext, useContext, useState, ReactNode } from "react";

export type FormIntent = "general" | "strategy-call" | "urgent" | "case-study";

interface FormContextType {
  isOpen: boolean;
  intent: FormIntent;
  prefilled?: { category?: string; symptoms?: string[] };
  openForm: (intent?: FormIntent, prefilled?: { category?: string; symptoms?: string[] }) => void;
  closeForm: () => void;
}

export const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [intent, setIntent] = useState<FormIntent>("general");
  const [prefilled, setPrefilled] = useState<{ category?: string; symptoms?: string[] } | undefined>(undefined);

  const openForm = (newIntent: FormIntent = "general", newPrefilled?: { category?: string; symptoms?: string[] }) => {
    setIntent(newIntent);
    setPrefilled(newPrefilled);
    setIsOpen(true);
    document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
  };

  const closeForm = () => {
    setIsOpen(false);
    document.body.style.overflow = ""; // Restore scrolling
  };

  return (
    <FormContext.Provider value={{ isOpen, intent, prefilled, openForm, closeForm }}>
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useForm must be used within a FormProvider");
  }
  return context;
}