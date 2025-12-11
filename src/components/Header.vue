<template>
  <header class="header">
    <div style="display: flex; justify-content: flex-end; margin-bottom: -20px;">
       <button @click="themeStore.toggleTheme()" class="btn-icon" :title="themeStore.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'">
         {{ themeStore.theme === 'dark' ? '☀️' : '🌙' }}
       </button>
    </div>
    <h1>My List</h1>
    <nav class="nav-links">
      <RouterLink to="/" class="nav-link">Todo</RouterLink>
      <RouterLink to="/completed" class="nav-link">Completed</RouterLink>
    </nav>
  </header>
</template>

<script>
import { useTheme } from '@/stores/theme'

export default {
  setup() {
    const themeStore = useTheme()
    return { themeStore }
  }
}
</script>
