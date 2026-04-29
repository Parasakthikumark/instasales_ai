import { create } from "zustand";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  created_at: string;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  add: (notification: Omit<Notification, "id" | "read" | "created_at">) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clear: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [
    {
      id: "1",
      title: "New Lead Captured",
      message: "@fitness_guru commented 'PLAN' on your post",
      type: "success",
      read: false,
      created_at: new Date(Date.now() - 300000).toISOString(),
    },
    {
      id: "2",
      title: "Brand Deal Detected",
      message: "Nike reached out for a collaboration",
      type: "info",
      read: false,
      created_at: new Date(Date.now() - 600000).toISOString(),
    },
    {
      id: "3",
      title: "DM Limit Warning",
      message: "You've used 80% of your monthly DM quota",
      type: "warning",
      read: false,
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
  ],
  unreadCount: 3,

  add: (notification) => {
    const newNotif: Notification = {
      ...notification,
      id: Date.now().toString(),
      read: false,
      created_at: new Date().toISOString(),
    };
    set((state) => ({
      notifications: [newNotif, ...state.notifications],
      unreadCount: state.unreadCount + 1,
    }));
  },

  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),

  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  clear: () => set({ notifications: [], unreadCount: 0 }),
}));
