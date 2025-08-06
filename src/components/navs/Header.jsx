import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, UserCircleIcon, XIcon } from 'lucide-react';
import { Modal, Menu } from "@mantine/core";
import { useAuth } from "../../context/AuthContext";
import LoginModal from "../Auth/LoginModal";
import { AppUrl } from "../../config/api/utilities";


const Header = () => {
  const { user, logout, openLoginModal, closeLoginModal, isLoginModalOpen } = useAuth();

  return (
    <header className="bg-white shadow">
      <div className="md:mx-8 flex justify-between items-center py-2 px-6">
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
              <Menu.Item component="a" href="#">Change Travel Date</Menu.Item>
              {user ?
                <>
                  <Menu.Item component="a" href="/user/tickets">Show my Tickets</Menu.Item>
                  <Menu.Item component="a" href="#">Cancel Tickets</Menu.Item>
                </>
                :
                <>
                  <Menu.Item component="a" href="/get/ticket">Show my Ticket</Menu.Item>
                </>
              }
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
    </header>
  );
};

export default Header;