import Inputs from "./components/Inputs"
import Buttons from "./components/Buttons"
import { Container, Content, Row } from "./styles"
import { useState } from "react"


const App = () => {
  const [currentNumber, setCurrentNumber]= useState('0')
  const handleAddNumber = (num) =>{
    setCurrentNumber(prev => `${num}${prev ==='0'? '': prev }` )
  }
  const handleClear = () => {
    setCurrentNumber('0')
  }
  return (
    <Container className="App">
      <Content>
        <Inputs value={currentNumber}></Inputs>
        <Row>
          <Buttons label= "C" onClick={handleClear}/>
          <Buttons label= "( " onClick={() => handleAddNumber('(')}/>
          <Buttons label= ")" onClick={() => handleAddNumber(')')}/>
          <Buttons label= "/"  onClick={() => handleAddNumber('/')}/>
        </Row>
        <Row>
          <Buttons label= "7"  onClick={() => handleAddNumber('7')}/>
          <Buttons label= "8"  onClick={() => handleAddNumber('8')}/>
          <Buttons label= "9"  onClick={() => handleAddNumber('9')}/>
          <Buttons label= "x"  onClick={() => handleAddNumber('x')}/>
        </Row>
        <Row>
          <Buttons label= "4"  onClick={() => handleAddNumber('4')}/>
          <Buttons label= "5"  onClick={() => handleAddNumber('5')}/>
          <Buttons label= "6"  onClick={() => handleAddNumber('6')}/>
          <Buttons label= "-"  onClick={() => handleAddNumber('-')}/>
        </Row>
        <Row>
          <Buttons label= "1"  onClick={() => handleAddNumber('1')}/>
          <Buttons label= "2"  onClick={() => handleAddNumber('2')}/>
          <Buttons label= "3"  onClick={() => handleAddNumber('3')}/>
          <Buttons label= "+"  onClick={() => handleAddNumber('+')}/>
        </Row>
        <Row>
          <Buttons label= ","  onClick={() => handleAddNumber(',')}/>
          <Buttons label= "0"  onClick={() => handleAddNumber('0')}/>
          <Buttons label= "%"  onClick={() => handleAddNumber(',')}/>
          <Buttons label= "=" onClick={() => handleAddNumber('=')}/>
        </Row>
      </Content>
    </Container>
  )
}

export default App;
