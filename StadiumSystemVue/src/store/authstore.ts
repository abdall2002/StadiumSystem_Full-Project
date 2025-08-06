// stores/authStore.ts
import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    user: null as any,
    isAuthenticated: false,
  }),
  actions: {
    async login(username: string, password: string) {
      try {
        const response = await axios.post('https://localhost:7279/api/Auth/login', {
          userName: username,
          password: password,
        }, {
          withCredentials: true // مهم إذا كنت تستخدم AllowCredentials
        })

        this.token = response.data.token
        this.isAuthenticated = true
        localStorage.setItem('token', this.token)

        // تحميل بيانات المستخدم (اختياري)
        await this.fetchCurrentUser()
      } catch (error) {
        console.error('Login error:', error)
        throw error
      }
    },
    async fetchCurrentUser() {
      if (!this.token) return

      try {
        const response = await axios.get('https://localhost:7279/api/Auth', {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        })

        this.user = response.data
      } catch (error) {
        console.error('Failed to fetch user:', error)
      }
    },
    logout() {
      this.token = null
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('token')
    }
  }
})
