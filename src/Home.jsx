import { Outlet } from 'react-router-dom';
import RootPage from './Root';



function HomePage() {
    return (
    <>
        <RootPage />
        <main>
            <Outlet />
        </main>
    </>
    )
}

export default HomePage