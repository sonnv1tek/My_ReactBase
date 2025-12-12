import './App.css'
import { Route, Routes } from 'react-router-dom'
import NotFoundPage from './pages/404/NotFound.Page'
import TestPage from './pages/404/test.page'

function App() {
  return (
    <div className='min-h-screen w-full'>
      <Routes>
        <Route path='/' />
        <Route path='*' element={<NotFoundPage/>} />
        <Route path='/test' element={<TestPage/>} />
      </Routes>
    </div>
  )
}

export default App
