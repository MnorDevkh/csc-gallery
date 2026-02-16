<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { login as authLogin } from '../services/authService'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({ username: '', password: '' })
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  if (!form.password) {
    error.value = 'Password is required'
    return
  }
  loading.value = true
  try {
    const res = await authLogin({
      username_or_email: form.username,
      password: form.password,
    })
    authStore.setAuth(res.access_token, res.user ?? { id: '', username: form.username })
    const redirect = route.query.redirect || '/admin'
    router.push(redirect)
  } catch (e) {
    error.value = e.response?.data?.detail ?? 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="mx-auto flex max-w-md flex-1 flex-col justify-center px-4 py-12">
    <h1 class="text-2xl font-bold text-[var(--color-text)]">Admin login</h1>
    <form class="mt-6 flex flex-col gap-4" @submit.prevent="submit">
      <div>
        <label for="username" class="block text-sm font-medium text-[var(--color-text)]">
          Username or email
        </label>
        <input
          id="username"
          v-model="form.username"
          type="text"
          autocomplete="username"
          class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        />
      </div>
      <div>
        <label for="password" class="block text-sm font-medium text-[var(--color-text)]">
          Password
        </label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          autocomplete="current-password"
          class="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[var(--color-text)]"
        />
      </div>
      <p v-if="error" class="text-sm text-red-500">{{ error }}</p>
      <button
        type="submit"
        class="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-white hover:opacity-90 disabled:opacity-50"
        :disabled="loading"
      >
        {{ loading ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>
  </main>
</template>
