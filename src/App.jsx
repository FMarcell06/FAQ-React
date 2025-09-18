import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Faq } from './components/Faq'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='min-h-screen bg-gradient-to-br from-indigo-400 to-violet-400 flex justify-center items-center'>
      <div className='max-w-2xl bg-indigo-50 shadow-xl rounded-2xl p-3 box-border'>
        <h1 className='text-2xl font-bold underline mb-5 text-center text-blue-900'>Questions and answers</h1>
          <Faq/>
      </div>
    </div>
    </>
  )
}

export default App
