import { create } from 'zustand';

export const useUIStore = create((set) => ({
  activeModal: null,      
  modalPayload: null,     
  sidebarOpen: true,
  theme: 'light',
  
  openModal: (modalName, payload = null) => set({ activeModal: modalName, modalPayload: payload }),
  closeModal: () => set({ activeModal: null, modalPayload: null }),
  
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme })
}));
