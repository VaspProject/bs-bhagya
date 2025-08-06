import React, { createContext, useContext, useState } from 'react';

const FilterContext = createContext();

export const useFilter = () => {
  return useContext(FilterContext);
};

export const FilterProvider = ({ children }) => {
  const [doFilter, setDoFilter]=useState(false);
  const [filteredItems, setFilteredItems] = useState([]);

  const [filterOptions, setFilterOptions] = useState({
    depTime: [],
    arrTime: [],
    busTypes: [],
    operators: [],
    boardingPoints: [],
    droppingPoints: [],
    priceRange: [],
    filtering:[],
    counter:0
  });

  const updateFilterOptions = (newOptions) => {
    setFilterOptions((prev) => ({ ...prev, ...newOptions, counter: prev.counter + 1 }));
  };

  const clearFilters = () => {
    setFilterOptions({
      depTime: [],
      arrTime: [],
      busTypes: [],
      operators: [],
      boardingPoints: [],
      droppingPoints: [],
      priceRange: [],
      filtering:[],
      counter:0
    });
  };

  const removeFilter = (str) => {
    let updatedFilterOptions = { ...filterOptions };
  
    switch (str) {
      case 'deptime':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          depTime: [], 
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'deptime'), 
        };
        break;
      case 'arrtime':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          arrTime: [], 
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'arrtime'),
        };
        break;
      case 'bustype':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          busTypes: [], 
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'bustype'), 
        };
        break;
      case 'operators':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          operators: [],
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'operators'), 
        };
        break;
      case 'boarding':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          boardingPoints: [], 
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'boarding'), 
        };
        break;
      case 'dropping':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          droppingPoints: [], 
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'dropping'), 
        };
        break;
      case 'price':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          priceRange: [0,5000], // Clear price range
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'price'), 
        };
        break;
      default:
        break;
    }
    updateFilterOptions(updatedFilterOptions);
  };
  

  return (
    <FilterContext.Provider value={{ filterOptions, updateFilterOptions,removeFilter, clearFilters, doFilter, setDoFilter ,filteredItems, setFilteredItems}}>
      {children}
    </FilterContext.Provider>
  );
}; 