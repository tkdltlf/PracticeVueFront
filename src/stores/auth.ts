import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const authenticated = ref(false)
  const checked = ref(false)

  async function checkAuth(force = false) {
    if (checked.value && !force) {
      return authenticated.value
    }

    try {
      const response = await fetch('/auth/me', {
        method: 'POST',
        cache: 'no-store',
      })

      authenticated.value = response.ok
    } catch {
      authenticated.value = false
    } finally {
      checked.value = true
    }

    return authenticated.value
  }

  function setAuthenticated(value: boolean) {
    authenticated.value = value
    checked.value = true
  }

  function clearAuth() {
    authenticated.value = false
    checked.value = true
  }

  return {
    authenticated,
    checked,
    checkAuth,
    setAuthenticated,
    clearAuth,
  }
})
