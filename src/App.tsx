
import { Navigate, Route, Routes } from "react-router-dom"
import Layout from "./layout/Layout"
import TodoPage from "./features/todo/pages/TodoPage"
import PostPage from "./features/post/pages/PostPage"
import ThreeDPage from "./features/threeD/pages/ThreeDPage"
import CalculatorPage from "./features/calculator/pages/CalculatorPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="todos" />} />
      <Route element={<Layout />}>
        <Route path="todos" element={<TodoPage />} />
        <Route path="posts" element={<PostPage />} />
        <Route path="threed" element={<ThreeDPage />} />
        <Route path="calculator" element={<CalculatorPage />} />
      </Route>
    </Routes>
  )
}

export default App
