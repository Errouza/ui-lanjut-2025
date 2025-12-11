<template>
  <div class="completed-page">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h3 style="margin: 0;">Completed ✅</h3>
      <button v-if="completedTodos.length > 0" @click="clearCompleted()" class="btn-primary" style="background: var(--danger); font-size: 0.8rem; padding: 8px 16px;">
        Clear All
      </button>
    </div>

    <TransitionGroup name="list" tag="ul" class="todo-list">
      <li
        v-for="completedTodo in completedTodos"
        :key="completedTodo.id"
        class="todo-item"
        style="border-left: 4px solid var(--success)"
      >
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="todo-text" style="text-decoration: line-through; opacity: 0.7">{{ completedTodo.text }}</span>
            <span :class="['badge', `badge-${completedTodo.urgency || 'normal'}`]" style="opacity: 0.7;">{{ completedTodo.urgency || 'normal' }}</span>
          </div>
          <small style="font-size: 0.7rem; color: var(--text-muted);">{{ new Date(completedTodo.createdAt).toLocaleString() }}</small>
        </div>
        <span style="font-size: 0.8rem; color: var(--success); font-weight: bold">Done</span>
      </li>
    </TransitionGroup>

    <div
      v-if="completedTodos.length === 0"
      style="text-align: center; color: var(--text-muted); margin-top: 20px"
    >
      <i>No completed tasks yet. Keep going! 🚀</i>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useTodos } from '@/stores/todos'

export default {
  computed: {
    ...mapState(useTodos, ['completedTodos']),
  },
  methods: {
    ...mapActions(useTodos, ['clearCompleted']),
  },
}
</script>
