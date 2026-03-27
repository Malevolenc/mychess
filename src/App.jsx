import { createRoot } from 'react-dom/client'
import './index.css'

import ChessBoard from './components/ChessBoard'



createRoot(document.getElementById('root')).render(
  <>
    <ChessBoard key={"chessboard1"}></ChessBoard>

  </>
)





