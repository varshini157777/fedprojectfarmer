import { create } from 'zustand'

const USERS_KEY = 'sf_users'
const CURRENT_USER_KEY = 'sf_current_user'
const PRODUCTS_KEY = 'sf_products'
const REQUESTS_KEY = 'sf_requests'

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const persist = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

export const useAppStore = create((set, get) => ({
  users: [],
  currentUser: null,
  products: [],
  requests: [],

  initFromStorage: () => {
    set({
      users: load(USERS_KEY, []),
      currentUser: load(CURRENT_USER_KEY, null),
      products: load(PRODUCTS_KEY, []),
      requests: load(REQUESTS_KEY, []),
    })
  },

  signup: (payload) => {
    const users = [...get().users, payload]
    persist(USERS_KEY, users)
    set({ users })
  },

  login: ({ email, password }) => {
    const user = get().users.find((u) => u.email === email && u.password === password)
    if (!user) return null
    persist(CURRENT_USER_KEY, user)
    set({ currentUser: user })
    return user
  },

  logout: () => {
    persist(CURRENT_USER_KEY, null)
    set({ currentUser: null })
  },

  addProduct: (product) => {
    const products = [...get().products, product]
    persist(PRODUCTS_KEY, products)
    set({ products })
  },

  addRequest: (request) => {
    const requests = [...get().requests, request]
    persist(REQUESTS_KEY, requests)
    set({ requests })
  },

  updateRequestStatus: (id, status) => {
    const requests = get().requests.map((r) => (r.id === id ? { ...r, status } : r))
    persist(REQUESTS_KEY, requests)
    set({ requests })
  },
}))
