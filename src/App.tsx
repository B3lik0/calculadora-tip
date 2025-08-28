import './App.css'
import Input from './components/Input'
import Tittle from './components/Tittle'
import Tips from './components/Tips'
function App() {
  return (
    <>
      <Tittle />
      <div className='bg-white p-4 w-[300px] mx-auto flex flex-col rounded-lg shadow-md gap-2'>
        <Input name="tip" id="tip" label="Ingrese el total" icon="dollar" />
        <Tips />
        <Input name="people" id="people" label="Cantidad de comensales" icon='people' />
        <div className='bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md'>
          <input type="number" name="" id="total" />
          <label htmlFor="total">Total</label>
        </div>

      </div>
    </>
  )
}

export default App
