import { InputContainer } from "./styles"
const Inputs = ({value}) => {
  return (
    <InputContainer>
      <input disabled value = {value}></input>
    </InputContainer>
  )
}

export default Inputs