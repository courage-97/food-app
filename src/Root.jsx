import { Link } from 'react-router-dom'
import './RootPage.css';

function RootPage() {
    return (
        <nav>
            <ul>
                <li><Link  to={'/home'}>Home</Link></li>
                <li><Link to={'/stars'}>Stars</Link></li>
            </ul>
        </nav>
    )
}

export default RootPage