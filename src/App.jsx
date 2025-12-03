import './App.css'
import { useState } from "react";
import Component from './components/Component/Component.jsx'
import ColorChangeComponent from './components/ColorChangeComponent/ColorChangeComponent.jsx'
import PageTitle from './components/PageTitle/PageTitle.jsx'


function App() {
  const[title,setTitle]=useState('Project')

  return (
    <>
      <Component />
      <ColorChangeComponent/>
      {/* <PageTitle title={title}/> */}
      <input type="text" value={title} onChange={(e)=>(setTitle(event.target.value)) }/>
      {/* <PageTitle title='Project 1'/> */}
      <PageTitle title={title}/>
    </>
  )
}

export default App