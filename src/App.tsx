
import Increase from './components/PTIT_CNTT3_IT104_Session18_Exercise01/Increase'
import InputText from './components/PTIT_CNTT3_IT104_Session18_Exercise05/InputText'
import InputRadio from './components/PTIT_CNTT3_IT104_Session18_Exercise06/InputRadio'
import Exercise07 from './components/PTIT_CNTT3_IT104_Session18_Exercise07/Exercise07'
import Exercise08 from './components/PTIT_CNTT3_IT104_Session18_Exercise08/Exercise08'
import Exercise09 from './components/PTIT_CNTT3_IT104_Session18_Exercise09/Exercise09'
import Todo from './components/Todo'
import UseReduce from './components/UseReduce'

export default function App() {
  return (
    <div>
      <h1>Session18</h1>
      <UseReduce></UseReduce><hr />
      <Todo></Todo><hr />
      <h3>Bài 1</h3>
      <Increase></Increase>
      <hr />

      <h3>Bài 5</h3>
      <InputText></InputText>
      <hr />

      <h3>Bài 6</h3>
      <InputRadio></InputRadio>
      <hr />

      <h3>Bài 7</h3>
      <Exercise07></Exercise07>
      <hr />

      <h3>Bài 8</h3>
      <Exercise08></Exercise08>
      <hr />

      <h3>Bài 9</h3>
      <Exercise09></Exercise09>
    </div>
  )
}
