
import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countruies/Countries'

function App() {

  const countriesData = fetch("https://openapi.programming-hero.com/api/all")
    .then(res => res.json());

  return (
    <>
      <Suspense fallback={<p>This page is Loading..........</p>}>
        <Countries countriesData={countriesData}></Countries>
      </Suspense>

    </>
  )
}

export default App
