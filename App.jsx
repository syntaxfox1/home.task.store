"use client"

import { useEffect, useState } from "react"

const filters = [
  { value: "all", label: "Все" },
  { value: "active", label: "Активные" },
  { value: "done", label: "Выполненные" },
]

const storageKey = "tasks"

export default function Home() {
  const [tasks, setTasks] = useState(null)
  const [newTask, setNewTask] = useState("")
  const [filter, setFilter] = useState("all")
  const [query, setQuery] = useState("")
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      const parsed = saved ? JSON.parse(saved) : []
      setTasks(Array.isArray(parsed) ? parsed : [])
    } catch {
      setTasks([])
    }
  }, [])

  useEffect(() => {
    if (tasks !== null) {
      localStorage.setItem(storageKey, JSON.stringify(tasks))
    }
  }, [tasks])

  function addTask() {
    const text = newTask.trim()
    if (!text) return

    const task = { id: crypto.randomUUID(), text, done: false }
    setTasks((current) => [...(current ?? []), task])
    setNewTask("")
  }

  function toggleTask(id) {
    setTasks((current) =>
      (current ?? []).map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  function deleteTask(id) {
    if (window.confirm("Удалить задачу?")) {
      setTasks((current) => (current ?? []).filter((task) => task.id !== id))
      if (editing?.id === id) setEditing(null)
    }
  }

  function saveEdit() {
    if (!editing) return
    const text = editing.text.trim()
    if (!text) return

    setTasks((current) =>
      (current ?? []).map((task) =>
        task.id === editing.id ? { ...task, text } : task
      )
    )
    setEditing(null)
  }

  if (tasks === null) return null

  const searchText = query.trim()
  const normalizedQuery = searchText.toLowerCase()

  const visibleTasks = tasks.filter((task) => {
    const matchesFilter = filter === "all" || task.done === (filter === "done")
    return matchesFilter && task.text.toLowerCase().includes(normalizedQuery)
  })

  return (
    <main className="mx-auto max-w-xl space-y-5 p-6">
      <h1 className="text-2xl font-bold">Список задач</h1>

      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          addTask()
        }}
      >
        <input
          aria-label="Новая задача"
          className="min-w-0 flex-1 rounded border px-3 py-2"
          placeholder="Новая задача"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
        />
        <button type="submit" className="rounded bg-blue-700 px-3 text-white">
          Добавить
        </button>
      </form>

      <div className="flex flex-wrap gap-2" aria-label="Фильтры задач" role="group">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            className={`rounded border px-3 py-1 ${
              filter === value ? "border-blue-700 bg-blue-700 text-white" : ""
            }`}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="search"
          aria-label="Поиск задач"
          className="min-w-0 flex-1 rounded border px-3 py-2"
          placeholder="Найти задачу"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button
            type="button"
            aria-label="Очистить поиск"
            className="rounded border px-3"
            onClick={() => setQuery("")}
          >
            ×
          </button>
        )}
      </div>

      {visibleTasks.length === 0 ? (
        <p>{searchText ? `По запросу „${searchText}“ ничего не найдено` : "Задач нет"}</p>
      ) : (
        <ul className="space-y-2">
          {visibleTasks.map((task) => (
            <li key={task.id} className="flex items-center gap-3 rounded border p-3">
              <input
                type="checkbox"
                aria-label={`Выполнена: ${task.text}`}
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />

              {editing?.id === task.id ? (
                <input
                  autoFocus
                  aria-label="Редактировать задачу"
                  className="min-w-0 flex-1 rounded border px-2 py-1"
                  value={editing.text}
                  onChange={(event) =>
                    setEditing({ id: task.id, text: event.target.value })
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setEditing(null)
                    if (event.key === "Enter") saveEdit()
                  }}
                />
              ) : (
                <span
                  className={`min-w-0 flex-1 break-words ${task.done ? "line-through" : ""}`}
                  title="Двойной клик для редактирования"
                  onDoubleClick={() => setEditing({ id: task.id, text: task.text })}
                >
                  {task.text}
                </span>
              )}

              <button
                type="button"
                aria-label={`Удалить: ${task.text}`}
                className="rounded border px-2"
                onClick={() => deleteTask(task.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}