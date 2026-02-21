import Inputs from "./components/Inputs"
import Buttons from "./components/Buttons"
import { Container, Content, Row } from "./styles"
import { useState } from "react"


const App = () => {
  const [currentNumber, setCurrentNumber]= useState('0')
  const handleAddNumber = (num) =>{
    setCurrentNumber(prev => `${prev ==='0'? '': prev }${num}` )
  }
  const handleClear = () => {
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation("")
  }
  const [firstNumber, setFirstNumber ] = useState('0')
  const handleDivideNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber (String(currentNumber))
      setCurrentNumber('0')
      setOperation('/')
    } else{
        const divide = Number(firstNumber) / Number(currentNumber)
        setCurrentNumber(String(divide))
        setOperation("")
    }
  }
    const handleMultiplyNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber (String(currentNumber))
      setCurrentNumber('0')
      setOperation('x')
    } else{
        const multiply = Number(firstNumber) * Number(currentNumber)
        setCurrentNumber(String(multiply))
        setOperation("")
    }
  } 
  const handleRemNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber (String(currentNumber))
      setCurrentNumber('0')
      setOperation('-')
    } else{
        const rem = Number(firstNumber) - Number(currentNumber)
        setCurrentNumber(String(rem))
        setOperation("")
    }
  }  
  const handleSumNumber = () => {
    if(firstNumber === '0'){
      setFirstNumber (String(currentNumber))
      setCurrentNumber('0')
      setOperation('+')
    } else{
        const sum = Number(firstNumber) + Number(currentNumber)
        setCurrentNumber(String(sum))
        setOperation("")
    }
  }
  const [operation, setOperation] = useState("")
  const handleEquals = () => {
    if(firstNumber !== '0' && operation !== "" && currentNumber !== '0'){
      switch(operation){
        case '+': 
          handleSumNumber()
          break
        case '-': 
          handleRemNumber()
          break
        case 'x': 
          handleMultiplyNumber()
          break
        case '/': 
          handleDivideNumber()
          break
        default: 
          break
      }
    } 
  }

  return (
    <Container className="App">
      <Content>
        <Inputs value={currentNumber}></Inputs>
        <Row>
          <Buttons label= "C" onClick={handleClear}/>
          <Buttons label= "( " onClick={() => handleAddNumber('(')}/>
          <Buttons label= ")" onClick={() => handleAddNumber(')')}/>
          <Buttons label= "/"  onClick={ handleDivideNumber}/>
        </Row>
        <Row>
          <Buttons label= "7"  onClick={() => handleAddNumber('7')}/>
          <Buttons label= "8"  onClick={() => handleAddNumber('8')}/>
          <Buttons label= "9"  onClick={() => handleAddNumber('9')}/>
          <Buttons label= "x"  onClick={handleMultiplyNumber}/>
        </Row>
        <Row>
          <Buttons label= "4"  onClick={() => handleAddNumber('4')}/>
          <Buttons label= "5"  onClick={() => handleAddNumber('5')}/>
          <Buttons label= "6"  onClick={() => handleAddNumber('6')}/>
          <Buttons label= "-"  onClick={handleRemNumber}/>
        </Row>
        <Row>
          <Buttons label= "1"  onClick={() => handleAddNumber('1')}/>
          <Buttons label= "2"  onClick={() => handleAddNumber('2')}/>
          <Buttons label= "3"  onClick={() => handleAddNumber('3')}/>
          <Buttons label= "+"  onClick={handleSumNumber}/>
        </Row>
        <Row>
          <Buttons label= "."  onClick={() => handleAddNumber('.')}/>
          <Buttons label= "0"  onClick={() => handleAddNumber('0')}/>
          <Buttons label= "%"  onClick={() => handleAddNumber('%')}/>
          <Buttons label= "=" onClick={handleEquals}/>
        </Row>
      </Content>
    </Container>
  )
}

export default App;
