import { useSearchParams } from "react-router-dom"
import { useState } from "react"
import { useTodoList } from "@/hooks/useTodoList"
import { useNavigate } from "react-router-dom"


const Edit = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [storedTodoList, setStoredTodoList] = useTodoList()  
  const [title, setTitle] = useState(searchParams.get('title'))
  
  const handleDone = () => {
    const id = searchParams.get('id')
    const newTodoList = storedTodoList.map((todo) => {
      if (todo.id === Number(id)) {
        todo.title = title
        return todo
      }
      return todo
    })
    setStoredTodoList(newTodoList);
    navigate('/')
  }

  return (
    <>
      <h1>編輯待辦事項</h1>
      <div>
        <input value={title} onChange={(event) => setTitle(event.target.value)}/>
        <button onClick={handleDone}>編輯完成</button>
      </div>
    </>
  )
}

export default Edit