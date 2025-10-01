import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import clsx from "clsx"
import './index.css'
import { useTodoList } from "@/hooks/useTodoList"

const Home = () => {
  const [isDark, setDark] = useState(false)
  const navigate = useNavigate()
  const [storedTodoList, setStoredTodoList] = useTodoList()  
  const [title, setTitle] = useState('')
  const [searchTitle, setSearchTitle] = useState('')
  const [todoList, setTodoList] = useState(storedTodoList) 

  const handleAdd = () => {
    if (!title.trim()) {
      alert('請輸入待辦事項')
      return
    }
    const newTodoList = [...todoList, {
      id: Math.floor(Math.random() * 100),
      title,
      completed: false
    }]
    setTodoList(newTodoList)
    setStoredTodoList(newTodoList)
    setTitle('')
  }

  const handleDelete = (id) => {
    const newTodoList = todoList.filter((todo) => todo.id !== id)
    setTodoList(newTodoList)
    setStoredTodoList(newTodoList)
  }

  const handleChange = (id) => {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === id) {
        todo.completed = !todo.completed
        return todo
      }
      return todo
    })
    setTodoList(newTodoList)
    setStoredTodoList(newTodoList)
  }

  const handleSearch = () => {
    if (!searchTitle.trim()) {
      alert('請輸入待辦事項')
      return
    }
    const filterTodos = storedTodoList.filter((todo) => todo.title.includes(searchTitle))
    setTodoList(filterTodos)
  }

  const filterSate = {
    All: "all",
    Incomplete: "incomplete",
    Done: "done"
  }
  const handleFilter = (state) => {
    switch(state){
      case filterSate.All:
        setTodoList(storedTodoList)
        break
      case filterSate.Incomplete:
        setTodoList(() => storedTodoList.filter((todo) => !todo.completed))
        break
      case filterSate.Done:
        setTodoList(() => storedTodoList.filter((todo) => todo.completed))
        break
      default:
    }
  }

  const handleEdit = (id) => {
    const todo = todoList.find((todo) => todo.id ===id)
    navigate(`/edit?id=${todo.id}&title=${todo.title}`)
  }

  const reset = () => {
    setStoredTodoList([])
    setTodoList([])
  }

  useEffect(() => {
    const defaultTodoList = [
    { id: 1, title: '吃飯', completed: false },
    { id: 2, title: '看書', completed: true },
    { id: 3, title: '做家事', completed: false }
  ];
    if (!todoList.length) {
      setStoredTodoList(defaultTodoList)
      setTodoList(defaultTodoList)
    }
  }, [])


  return (
    <div className={clsx({ bgDark: isDark})}>
      <button onClick={() => setDark(!isDark)}>切換背景</button>
      <div>
        <input value={title} onChange={(event) => setTitle(event.target.value)} type="text" />
        <button onClick={handleAdd}>新增</button>
      </div>

      <input value={searchTitle} onChange={(event) => setSearchTitle(event.target.value)} placeholder="請輸入搜尋關鍵字..." />
      <button onClick={handleSearch}>搜尋</button>
      <ul>
        {todoList.map((todo) => 
        <li key={todo.id}>
          <input type="checkbox" onChange={() => handleChange(todo.id)} checked={todo.completed} />
          <span className={clsx({ done: todo.completed})}>{todo.title}</span>
          <button onClick={() => handleEdit(todo.id)}>編輯</button>
          <button onClick={() => handleDelete(todo.id)}>刪除</button>
        </li>        
        )}
      </ul>

      <div>
        <button onClick={() => handleFilter(filterSate.All)}>全部</button>
        <button onClick={() => handleFilter(filterSate.Incomplete)}>未完成</button>
        <button onClick={() => handleFilter(filterSate.Done)}>完成</button>
        <button onClick={reset}>清除待辦事項</button>
      </div>
    </div>

  )
}

export default Home