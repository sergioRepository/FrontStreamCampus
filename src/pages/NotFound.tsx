import { Link } from 'react-router-dom'
import { Empty } from '../components/StateView'
import { buttonClass } from '../components/Button'

export default function NotFound() {
  return <Empty text="Esta función ya no está en cartelera." action={<Link to="/" className={buttonClass('primary')}>Volver al inicio</Link>} />
}
