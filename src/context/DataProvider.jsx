import React from 'react';
import { FilterProvider } from './FilterContext';
import { OperatorProvider } from './OperatorContext';
import { ScheduleProvider } from './ScheduleContext';
import {BookingProvider} from './BookingContext';

const DataProvider = ({ children }) => {
    return (
        <ScheduleProvider>
            <OperatorProvider>
                <FilterProvider>
                    <BookingProvider>
                        {children}
                    </BookingProvider>
                </FilterProvider>
            </OperatorProvider>
        </ScheduleProvider>
    );
};

export default DataProvider;