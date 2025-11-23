import './App.css'
import { useViewportSize } from './useViewportSize'

function Demo() {
  const { height, width } = useViewportSize()

  return (
    <>
      Width: {width}, height: {height}
    </>
  )
}
function App() {


  return (
    <>
      <Demo />
    </>
  )
}

export default App
