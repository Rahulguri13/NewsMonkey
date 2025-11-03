import React, { useState } from 'react'
import NavBar from './components/NavBar'
import News from './components/News'
import LoadingBar from 'react-top-loading-bar'
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";




const App = () => {

  const [progress, setProgress] = useState(0)
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
      document.body.style.color = "white";
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }


    return (
      <div>
        <BrowserRouter>
        <NavBar  mode={mode} toggleMode={toggleMode}/>
        <LoadingBar
        height={2}
        color='#f11946'
        progress={progress}
      />
        <Routes>
        <Route path="/" element={<News setProgress={setProgress}    key="general" pageSize={10} category="General"/>}></Route>
        <Route path="/business" element={<News setProgress={setProgress}     key="business" pageSize={10} category="business"/>}></Route>
        <Route path="/entertainment" element={<News setProgress={setProgress}     key="entertainment" pageSize={10} category="entertainment"/>}></Route>
        <Route path="/science" element={<News  setProgress={setProgress}   key="science" pageSize={10} category="science"/>}></Route>
        <Route path="/sports"  element={<News setProgress={setProgress}    key="sports" pageSize={10} category="sports"/>}></Route>
        <Route path="/technology" element={<News setProgress={setProgress}    key="technology" pageSize={10} category="technology"/>}></Route>
        <Route path="/health" element={<News setProgress={setProgress}    key="health" pageSize={10} category="health"/>}></Route>
        </Routes>
        </BrowserRouter>
      </div>
    )
}

export default App;

{/* <News    pageSize={10} category="gernal"/> */}
