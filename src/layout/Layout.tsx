import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { NavLink, Outlet } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';

const Layout = () => {
    const dark = useUIStore((s) => s.dark);
    const toggleDark = useUIStore((s) => s.toggleDark);

    useEffect(() => {
        if (dark) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    }, [dark]);

    return (
        <div className='w-full min-h-screen flex flex-col'>
            <header className='sticky top-0 z-10 w-full border-b bg-background'>
                <div className='max-w-5xl mx-auto px-6 py-4 flex items-center'>
                    <div className='flex-1 flex items-center'>
                        <h2 className='text-3xl font-bold'>React App</h2>
                    </div>
                    <nav className='flex-1 flex justify-center gap-3'>
                        <NavLink to="/todos">
                            {({ isActive }) => (
                                <Button className={isActive ? 'bg-red-500 hover:bg-red-600 text-white' : ''}>
                                    Todo
                                </Button>
                            )}
                        </NavLink>
                        <NavLink to="/posts">
                            {({ isActive }) => (
                                <Button className={isActive ? 'bg-red-500 hover:bg-red-600 text-white' : ''}>
                                    Post
                                </Button>
                            )}
                        </NavLink>
                        <NavLink to="/threed">
                            {({ isActive }) => (
                                <Button className={isActive ? 'bg-red-500 hover:bg-red-600 text-white' : ''}>
                                    3D
                                </Button>
                            )}
                        </NavLink>
                        <NavLink to="/calculator">
                            {({ isActive }) => (
                                <Button className={isActive ? 'bg-red-500 hover:bg-red-600 text-white' : ''}>
                                    계산기
                                </Button>
                            )}
                        </NavLink>
                    </nav>
                    <div className='flex-1 flex justify-end'>
                        <Button variant="outline" size="icon" onClick={toggleDark} aria-label={dark ? 'Light mode' : 'Dark mode'}>
                            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                        </Button>
                    </div>
                </div>
            </header>
            <main className='flex-1 flex justify-center'>
                <div className='p-6 w-full max-w-5xl'>
                    <Outlet />
                </div>
            </main>
        </div>
    )
};

export default Layout;