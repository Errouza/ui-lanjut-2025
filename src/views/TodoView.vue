<template>
  <div class="todo-page">
    <h3>To-Do ⏳</h3>
    <form @submit.prevent="addTodo" class="input-group" style="flex-direction: column; gap: 15px;">
      <div style="display: flex; gap: 10px; width: 100%;">
        <input v-model="todo.text" type="text" placeholder="What needs to be done?" name="text" style="flex: 1;" />
        <button :disabled="!todo.text" type="submit" class="btn-primary">Add</button>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <span style="font-size: 0.9rem; color: var(--text-muted);">Urgency:</span>
        <select v-model="selectedUrgency" class="form-select">
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>
    </form>

    <TransitionGroup name="list" tag="ul" class="todo-list">
      <li v-for="pendingTodo in pendingTodos" :key="pendingTodo.id" class="todo-item">
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="todo-text">{{ pendingTodo.text }}</span>
            <span :class="['badge', `badge-${pendingTodo.urgency || 'normal'}`]">{{ pendingTodo.urgency || 'normal' }}</span>
          </div>
          <small style="font-size: 0.7rem; color: var(--text-muted);">{{ new Date(pendingTodo.createdAt).toLocaleString() }}</small>
        </div>
        <div style="display: flex; gap: 8px">
          <button
            @click="updateTodo({ ...pendingTodo, isCompleted: true })"
            class="btn-icon success"
            title="Mark Complete"
          >
            ✓
          </button>
          <button @click="destroyTodo(pendingTodo.id)" class="btn-icon danger" title="Delete">
            ✕
          </button>
        </div>
      </li>
    </TransitionGroup>

    <div
      v-if="pendingTodos.length === 0"
      style="text-align: center; color: var(--text-muted); margin-top: 20px"
    >
      <i>No tasks yet. Add one above! ✨</i>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useTodos } from '@/stores/todos'

export default {
  data: () => ({
    todo: {
      id: null,
      text: null,
      isCompleted: false,
    },
    selectedUrgency: 'normal'
  }),
  computed: {
    ...mapState(useTodos, ['pendingTodos', 'completedTodos']),
  },
  methods: {
    ...mapActions(useTodos, ['storeTodo', 'updateTodo', 'destroyTodo']),
    addTodo() {
      if (!this.todo.text) return
      this.storeTodo({ text: this.todo.text, urgency: this.selectedUrgency })
      this.todo.text = ''
      this.selectedUrgency = 'normal'
    },
  },
}
</script>
