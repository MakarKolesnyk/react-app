import './App.css'
import Heading from './components/Heading'
import Link from './components/Link'
import Paragraf from './components/Paragraf'

function App() {
  const name = 'Fred'
  const isAdult = false 
  return (
    <>
    <h1 className='heading'>{isAdult?'Hello':'hi'},{name}!</h1>
    <Heading tittleContent="Something text" userName={name}/>
    <Paragraf content="content for paragraf"/>
    <Heading tittleContent="New tittle"/>
    <Paragraf content="Text lorem"/>
    <Link href="https://www.google.com/" content="google"/>
    </>
  )
}

export default App
