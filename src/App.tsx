import { Badge } from "./components/badge"
import { Button } from "./components/button"
import { Text } from "./components/text"

const trashIcon = "trash.png"


function App() {

  return (
    <div className="grid gap-3">

      <div className="flex flex-col gap-1">
        <Text variant="body-md">Teste</Text>
        <Text variant="body-md-bold">Teste</Text>
        <Text variant="body-sm-bold">Teste</Text>
      </div>

      <div className="flex gap-1">
        <img src={trashIcon} alt="" />
      </div>

      <div>
        <Badge variant="secondary">5</Badge>
        <Badge variant="primary">2 de 5</Badge>
      </div>

      <div>
        <Button variant="primary" size="md">Enviar</Button>
      </div>
    </div>
  )
}

export default App
