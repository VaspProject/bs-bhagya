import React, { createContext, useContext, useEffect, useState } from 'react';

// Create a Context
const ScheduleContext = createContext();

export const useSchedule = () => {
  return useContext(ScheduleContext);
};
// Create a provider component
const ScheduleProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [previousItems, setPreviousItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [seatIdentifiers, setSeatIdentifiers] = useState(null);

  const [stages, setStages] = useState(null);

  const [filterOptions, setFilterOptions] = useState({
    depTime: [],
    arrTime: [],
    busTypes: [],
    operators: [],
    boardingPoints: [],
    droppingPoints: [],
    priceRange: [],
    filtering: [],
    counter: 0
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
      filtering: [],
      counter: 0
    });
  };

  const removeFilter = (str) => {
    let updatedFilterOptions = { ...filterOptions };

    switch (str) {
      case 'deptime':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          depTime: [], // Clear depTime
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'deptime'), // Remove 'deptime' from filtering
        };
        break;
      case 'arrtime':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          arrTime: [], // Clear arrTime
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'arrtime'), // Remove 'arrtime' from filtering
        };
        break;
      case 'bustype':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          busTypes: [], // Clear busTypes
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'bustype'), // Remove 'bustype' from filtering
        };
        break;
      case 'operators':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          operators: [], // Clear operators
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'operators'), // Remove 'operators' from filtering
        };
        break;
      case 'boarding':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          boardingPoints: [], // Clear boarding points
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'boarding'), // Remove 'boarding' from filtering
        };
        break;
      case 'dropping':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          droppingPoints: [], // Clear dropping points
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'dropping'), // Remove 'dropping' from filtering
        };
        break;
      case 'price':
        updatedFilterOptions = {
          ...updatedFilterOptions,
          priceRange: [0, 5000], // Clear price range
          filtering: updatedFilterOptions.filtering.filter((item) => item !== 'price'), // Remove 'price' from filtering
        };
        break;
      default:
        break;
    }

    updateFilterOptions(updatedFilterOptions);
  };


  const filterItems = () => {
    const hasFilters = filterOptions.depTime.length > 0 ||
      filterOptions.arrTime.length > 0 ||
      filterOptions.busTypes.length > 0 ||
      filterOptions.priceRange.length > 0 ||
      filterOptions.boardingPoints.length > 0 ||
      filterOptions.droppingPoints.length > 0 ||
      filterOptions.operators.length > 0;

    if (!hasFilters) {
      setFilteredItems(items);
      return;
    }

    const timeToMinutes = (time) => {
      const [hours, minutes] = time.split(":").map(Number);
      return hours * 60 + minutes;
    };


    const results = items.filter(item => {
      const depMinutes = timeToMinutes(item.dep_time);
      const arrMinutes = timeToMinutes(item.arr_time);
      const busTerms = item.bus_type.split(',').map(term => term.trim().toLowerCase());
      const bPoints = item.boarding_stages.trim().toLowerCase();
      const dPoints = item.dropoff_stages.trim().toLowerCase();

      const priceParts = item.fare_str.split(",");
      const prices = priceParts.map(part => parseFloat(part.split(":")[1]));

      const minPrice = prices.length === 1 ? prices[0] : Math.min(...prices);
      const maxPrice = prices.length === 1 ? prices[0] : Math.max(...prices);
      // Filter logic
      const depTimeMatch = filterOptions.depTime.length === 0 ||
        filterOptions.depTime.some(range => depMinutes >= range.from * 60 && depMinutes < range.to * 60);

      const arrTimeMatch = filterOptions.arrTime.length === 0 ||
        filterOptions.arrTime.some(range => arrMinutes >= range.from * 60 && arrMinutes < range.to * 60);

      const busTypeMatch = filterOptions.busTypes.length === 0 ||
        filterOptions.busTypes.some(type => busTerms.includes(type.toLowerCase()));

      const boardingMatch = filterOptions.boardingPoints.length === 0 ||
        filterOptions.boardingPoints.some(point => bPoints.includes(point.toLowerCase()));
        
      const dropoffMatch = filterOptions.droppingPoints.length === 0 ||
        filterOptions.droppingPoints.some(point => dPoints.includes(point.toLowerCase()));

      const operatorMatch = filterOptions.operators.length === 0 ||
        filterOptions.operators.some(operator => item.operator_service_name.toLowerCase().includes(operator.toLowerCase()));

      const priceRangeMatch = filterOptions.priceRange.length === 0 ||
        (minPrice >= filterOptions.priceRange[0] && maxPrice <= filterOptions.priceRange[1]);

      return depTimeMatch && arrTimeMatch && busTypeMatch && boardingMatch && dropoffMatch && operatorMatch && priceRangeMatch;
    });

    setFilteredItems(results);

  }

  useEffect(() => {
    filterItems();
  }, [filterOptions.counter, items])


  return (
    <ScheduleContext.Provider
      value={{
        items,
        previousItems,
        filteredItems,
        setItems,
        setPreviousItems,
        setFilteredItems,
        filterOptions,
        updateFilterOptions,
        removeFilter,
        clearFilters,
        stages,
        setStages,
        seatIdentifiers,
        setSeatIdentifiers
      }}>
      {children}
    </ScheduleContext.Provider>
  );
};












export { ScheduleContext, ScheduleProvider };