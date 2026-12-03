import './App.css'
import RenderMyDoc from './components/render-my-doc'
import { useState } from 'react'
import PaperProvider from './providers/paper.provider'
import InsertForm from './components/insert-form'


function App() {
  const [tab, setTab] = useState("preview")

  function changeTab(){
    setTab((pre) => {
      return pre === "form" ? "preview" : "form";
    })
  }

  return (
    <PaperProvider>
      <main className="flex min-h-screen w-full flex-col items-center justify-center gap-2.5">

        {/* switch b/w form and preview */}
        <div className="flex gap-2 bg-gray-600 py-2 px-4 rounded-lg m-2 fixed top-1">
          <span onClick={changeTab} className={`px-3 py-1 rounded-md text-white ${tab === "form" ? 'bg-gray-500' : ''}`}>Form</span>
          <span onClick={changeTab} className={`px-3 py-1 rounded-md text-white ${tab === "preview" ? 'bg-gray-500' : ''}`}>Preview</span>
        </div>

        {
          tab === "form" ? <InsertForm /> : <RenderMyDoc />
        }

      </main>
    </PaperProvider>
  )
}

export default App
