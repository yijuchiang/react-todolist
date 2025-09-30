import { createBrowserRouter } from "react-router-dom";
import { Home, Edit, NoFound } from '@/pages/index'

const router = createBrowserRouter([
  {
    path: '/', //根路徑
    element: <Home/>
  },
    {
    path: '/edit', //路徑小寫開頭
    element: <Edit/>
  },
      {
    path: '*', //404頁面，要放到最後面
    element: <NoFound/>
  }
])

export default router