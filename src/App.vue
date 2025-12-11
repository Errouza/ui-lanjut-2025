<template>
  <div class="layout">
    <AppHeader />
    <main class="main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
  </div>
</template>

<script>
import AppHeader from './components/Header.vue'
import AppFooter from './components/Footer.vue'
import { useTheme } from "./stores/theme"

export default {
  components: {
    AppHeader,
    AppFooter
  },
  setup() {
    const themeStore = useTheme()
    themeStore.initTheme()
  }
}
</script>
