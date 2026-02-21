import Inputs from "./components/Inputs"
import buttons from "./components/Buttons"
import { Container, Content } from "./styles"
const App = () => {
  return (
    <Container className="App">
      <Content>
        <Inputs>Ola</Inputs>
      </Content>
    </Container>
  )
}

export default App;
