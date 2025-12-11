import { defineStore } from "pinia"

export const useTodos = defineStore('useTodos', {
  state: () => ({
    nextId: parseInt(localStorage.getItem('nextId')) || 0,
    todos: JSON.parse(localStorage.getItem('todos')) || [],
  }),
  getters: {
    pendingTodos: (state) => {
      return state.todos.filter(todo => !todo.isCompleted).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    },
    completedTodos: (state) => {
      return state.todos.filter(todo => todo.isCompleted).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  },
  actions: {
    saveToLocalStorage() {
      localStorage.setItem('todos', JSON.stringify(this.todos))
      localStorage.setItem('nextId', this.nextId)
    },
    storeTodo(payload) {
      this.todos.push({
        id: this.nextId++,
        text: payload.text,
        isCompleted: false,
        urgency: payload.urgency || 'normal',
        createdAt: new Date().toISOString()
      })
      this.saveToLocalStorage()
    },
    updateTodo(payload) {
      const index = this.todos.findIndex(item => item.id == payload.id)
      if (index != -1) {
        this.todos[index] = { ...this.todos[index], text: payload.text, isCompleted: payload.isCompleted }
        this.saveToLocalStorage()
      }
    },
    destroyTodo(id) {
      const index = this.todos.findIndex(item => item.id == id)
      if (index > -1 && index < this.todos.length) {
        this.todos.splice(index, 1)
        this.saveToLocalStorage()
      }
    },
    clearCompleted() {
      this.todos = this.todos.filter(todo => !todo.isCompleted)
      this.saveToLocalStorage()
    }
  },
})
