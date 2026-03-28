import { useState } from 'react'
import data from "./data.json"
import './App.css'

const App = () => {
  const [state, setState] = useState(0)

  return (
    <div className="container">
      <main>
        <video
          src={data[state]?.videoURL}
          autoPlay
          controls
          muted
          loop
          poster={data[state]?.imgURL}
        ></video>

        {/* ✅ TITLE */}
        <h1>{data[state]?.title}</h1>
      </main>

      <aside>
        {data.map((e, i) => (
          <div key={i} className="thumb">
            <img
              src={e.imgURL}
              alt={e.title}
              onClick={() => setState(i)}
            />
           
          </div>
        ))}
      </aside>
    </div>
  )
}

export default App
