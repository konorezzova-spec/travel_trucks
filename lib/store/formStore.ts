import { BookFormValues } from '@/types/bookForm';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FormDraftStore {
  draft: BookFormValues;
  setDraft: (values: BookFormValues) => void;
  clearDraft: () => void;
  hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

const initialDraft: BookFormValues = {
  name: '',
  email: '',
};

export const useBookFormStore = create<FormDraftStore>()(
  persist(
    set => ({
      draft: initialDraft,
      hasHydrated: false,
      setDraft: values => set(() => ({ draft: values })),
      clearDraft: () => set(() => ({ draft: initialDraft })),
      setHasHydrated: state => set({ hasHydrated: state }),
    }),
    {
      // Ключ у localStorage
      name: 'book-form-draft',
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(true);
      },
    }
  )
);
