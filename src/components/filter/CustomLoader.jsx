import React from 'react';

const CustomLoader = () => {
  return (
    <div className="flex justify-center items-start  h-screen bg-gray-100">
      <div className="w-16 h-16 border-4 border-t-4 border-red-500 border-solid rounded-full animate-spin"></div>
    </div>
  );
}

export default CustomLoader;
