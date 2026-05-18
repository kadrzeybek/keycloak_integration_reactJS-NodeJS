import Protected from './components/Protected'
import Public from './components/Public'

import useAuth from './hooks/useAuth'

import './App.css'

function App() {
  const [isLogin, token] = useAuth()

    if (isLogin === null) {
    return <div>Loading...</div>;
  }
  return isLogin ? <Protected token={token} /> : <Public />;
}

export default App
