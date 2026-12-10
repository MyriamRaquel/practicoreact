/*ejercicio 2
import Myfriend from "./Myfriend";
function App() {
  return <Myfriend texto="My Friend" />
}
export default App */

//ejercicio 3//
import Hijo from "./Hijo"
import { useState } from 'react';

function App() {
  const [mensaje, setMensaje] = useState('');
  const manejarClick = () => {
    setMensaje('Hello my friend (from changed state)!');
  };
  return (
    <div>  
      <Hijo texto={mensaje} />
      <button onClick={manejarClick}>
        Click me
      </button>
    </div>
  );
}
export default App;
