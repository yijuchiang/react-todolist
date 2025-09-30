import { RouterProvider } from "react-router-dom"
import router from "./router/ index.jsx"

function App() {
  return <RouterProvider router={router}/> //如果沒有其他節點可直接結束
}

export default App
