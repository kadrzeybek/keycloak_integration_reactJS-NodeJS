import Protected from './components/Protected'
import Public from './components/Public'

import useAuth from './hooks/useAuth'

import './App.css'

function App() {
  const isLogin = useAuth()

    if (isLogin === null) {
    return <div>Loading...</div>; // 👈 kritik
  }
  return (
      isLogin ? <Protected /> : <Public />
    )
}

export default App
