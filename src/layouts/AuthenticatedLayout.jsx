import { AppShell, Burger, Menu, Modal, ScrollArea, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { TicketsIcon, UserIcon, UserCircleIcon, XIcon } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import LoginModal from '../components/Auth/LoginModal';
import { useAuth } from '../context/AuthContext';
import { AppUrl } from '../config/api/utilities';
import Footer from '../components/navs/Footer';

const MenuItems = [
    {
        heading: 'My Trips',
        section: 'tickets',
        path: '/user/tickets',
        icon: <TicketsIcon />
    },
    {
        heading: 'My Profile',
        section: 'profile',
        path: '/user/profile',
        icon: <UserIcon />
    },
];

const AuthenticatedLayout = ({ children, section = '' }) => {
    const [opened, { toggle }] = useDisclosure();

    return (
        <AppShell
            header={{ height: 96 }}
            navbar={{
                width: 300,
                breakpoint: 'sm',
                collapsed: { mobile: !opened, desktop: opened },
            }}
            padding="md"
        >
            <AppShell.Header>
                <div className="flex gap-2 items-center md:mx-8 ">
                    <Burger
                        opened={opened}
                        onClick={toggle}
                        // hiddenFrom="sm"
                        size="sm"
                    />
                    <HeaderContent />
                </div>
            </AppShell.Header>
            <AppShell.Navbar >
                <ScrollArea style={{ height: '100%' }}>
                    {MenuItems.map((item) => (
                        <Link
                            key={item.section}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '10px 15px',
                                color: section === item.section ? 'blue' : 'black',
                                backgroundColor: section === item.section ? '#f0f0f0' : 'transparent',
                            }}
                        >
                            {item.icon}
                            <Text ml="md">{item.heading}</Text>
                        </Link>
                    ))}
                </ScrollArea>
            </AppShell.Navbar>

            <AppShell.Main>
                {children}
            </AppShell.Main>
            <AppShell.Footer zIndex={300}>
                <Footer />
            </AppShell.Footer>
        </AppShell>
    );
}

export default AuthenticatedLayout;

const HeaderContent = () => {
    const { user, logout, openLoginModal, closeLoginModal, isLoginModalOpen } = useAuth();
    return (
        <>
            <div className="w-full flex-1 flex justify-between items-center py-2 px-6">
                <Link to="/">
                    <img
                        src="/assets/images/logo.png"
                        alt="logo"
                        className="w-[70px] md:w-[100px] h-auto"
                    />
                </Link>

                <nav className="space-x-4 md:flex">

                    <a
                        href="#"
                        className="text-gray-600 hover:text-red-500 flex items-center"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-5 h-5 mr-2 mt-1"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                            />
                        </svg>
                        Help
                    </a>
                    <Menu>
                        <Menu.Target>
                            <button className="text-gray-600 hover:text-red-500 flex items-center gap-1">
                                <UserCircleIcon className="w-5 h-5 rounded-full" />
                                <span>My Account</span>
                            </button>
                        </Menu.Target>

                        <Menu.Dropdown>
                            {user ?
                                <Menu.Item component="a" href="/user/profile">
                                    <div className="flex justify-between gap-1">
                                        {user.image ? (
                                            <img className='w-8 h-8 rounded-full' src={user.image.startsWith('http') ? user.image : `${AppUrl}/${user.image}`} alt={user.name} referrerPolicy="no-referrer" />
                                        ) : (
                                            <UserCircleIcon className="w-8 h-8 rounded-full" />
                                        )}

                                        <div className="flex flex-col text-right">
                                            {!user.name.startsWith('Guest') ?
                                                <>
                                                    <span className="text-xs font-semibold">{user.name}</span>
                                                    <span className="text-[8px]">{user.phone || user.email}</span>
                                                </>
                                                :
                                                <>
                                                    <span className="text-xs font-semibold">{user.phone}</span>
                                                    <span className="text-[10px]">{user.name || user.email}</span>
                                                </>
                                            }
                                        </div>

                                    </div>
                                </Menu.Item>
                                :
                                null
                            }
                            <Menu.Item component="a" href="/user/tickets">Cancel Tickets</Menu.Item>
                            <Menu.Item component="a" href="#">Change Travel Date</Menu.Item>
                            <Menu.Item component="a" href="/user/tickets">Show my Ticket</Menu.Item>
                            <Menu.Item component="a" href="#">Email/SMS</Menu.Item>
                            {user ?
                                <Menu.Item onClick={logout}>Logout</Menu.Item>
                                :
                                <Menu.Item onClick={openLoginModal}>Login/Signup</Menu.Item>
                            }
                        </Menu.Dropdown>
                    </Menu>

                </nav>
            </div>
            <Modal
                opened={isLoginModalOpen}
                size={'650px'}
                onClose={closeLoginModal}
                padding={0}
                withCloseButton={false}
                closeOnClickOutside={false}
            >
                <LoginModal close={closeLoginModal} />
                <div className="absolute top-2 right-2">
                    <span className="cursor-pointer text-gray-500 font-thin" onClick={closeLoginModal}>
                        <XIcon className="w-5" />
                    </span>
                </div>
            </Modal>
        </>
    );
}