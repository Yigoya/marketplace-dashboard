import { create } from 'zustand'

export type Toast = { id: number; title?: string; message: string; variant?: 'default' | 'success' | 'error' }

let idSeq = 1

type ToastStore = {
  toasts: Toast[]
  show: (t: Omit<Toast, 'id'>) => void
  dismiss: (id: number) => void
}

export const useToast = create<ToastStore>((set) => ({
  toasts: [],
  show: (t) => set((s) => ({ toasts: [...s.toasts, { id: idSeq++, ...t }] })),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}))

export function toastSuccess(message: string, title?: string) { useToast.getState().show({ message, title, variant: 'success' }) }
export function toastError(message: string, title?: string) { useToast.getState().show({ message, title, variant: 'error' }) }
