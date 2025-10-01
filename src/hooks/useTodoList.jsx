import { useState } from "react"

export const useTodoList = () => {
  const data = JSON.parse(localStorage.getItem('todoList')) 
  const [storedTodoList, setStoredTodoList] = useState(data || [])
  const setTodoList = (value) => {
    localStorage.setItem('todoList', JSON.stringify(value))
    setStoredTodoList(value)
  }
  return [storedTodoList, setTodoList]
}

export const setStorage = (todoList) => {
  localStorage.setItem('todoList', JSON.stringify(todoList))
}

export const getStorage = () => {
  return JSON.parse(localStorage.getItem('todoList')) || []
}