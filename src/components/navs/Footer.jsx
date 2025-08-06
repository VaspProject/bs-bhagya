import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-red-900 py-6">
        <div className="mx-2 md:mx-8 text-white flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
                <p className="text-md text-center md:text-left">&copy; 2024 careBus. All rights reserved. Developed by <a href="https://www.vasptechnologies.com/" className="text-gray-100 hover:text-white" target="_blank">Vasp Technologies Pvt. Ltd.</a></p>
            </div>
            <div className="flex flex-col md:flex-row text-center justify-center md:justify-end">
                <a href="#" className="text-gray-400 hover:text-white text-sm mx-2 mb-2 md:mb-0">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm mx-2 mb-2 md:mb-0">Refund Policy</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm mx-2 mb-2 md:mb-0">Terms & Conditions</a>
            </div>
        </div>
    </footer>
  )
}

export default Footer
