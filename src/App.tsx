import { Outlet } from 'react-router'
import { Navbar } from './components/navbar/navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default App
