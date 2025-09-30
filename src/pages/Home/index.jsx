const Home = () => {
  return (
    <>
    <button>切換背景</button>
      <div>
        <input type="text" />
        <button>新增</button>
      </div>

      <input type="text" placeholder="請輸入搜尋關鍵字..." />
      <button>搜尋</button>
      <ul>
        <li>
          <input type="checkbox" />
          <span>吃飯</span>
          <button>編輯</button>
          <button>刪除</button>
        </li>
        <li>
          <input type="checkbox" />
          <span>逛街</span>
          <button>編輯</button>
          <button>刪除</button>
        </li>
        <li>
          <input type="checkbox" />
          <span>做家事</span>
          <button>編輯</button>
          <button>刪除</button>
        </li>
      </ul>

      <div>
        <button>全部</button>
        <button>未完成</button>
        <button>完成</button>
        <button>清除待辦事項</button>
      </div>
    </>

  )
}

export default Home