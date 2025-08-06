import { Button } from '@mantine/core';
import React from 'react';
import { useFilter } from '../../context/FilterContext';

const convertTo12HourFormat = (time) => {
    const hours = Math.floor(time);
    const minutes = (time - hours) * 60;
    const period = hours < 12 ? 'AM' : 'PM';
    const hour12 = hours % 12 || 12; // Convert 0 hours to 12 for AM
    const minute = minutes > 0 ? `:${String(minutes).padStart(2, '0')}` : '';
    return `${hour12}${minute} ${period}`;
};

const combineTimeRanges = (ranges) => {
    if (ranges.length < 2) return ranges;

    const combined = [];
    let currentRange = ranges[0];

    for (let i = 1; i < ranges.length; i++) {
        const nextRange = ranges[i];
        if (currentRange.to >= nextRange.from) {
            currentRange = { from: currentRange.from, to: Math.max(currentRange.to, nextRange.to) };
        } else {
            combined.push(currentRange);
            currentRange = nextRange;
        }
    }
    combined.push(currentRange); // Add the last combined range
    return combined;
};

const ResetFilter = () => {
    const { filterOptions, removeFilter, clearFilters } = useFilter();

    if (filterOptions.filtering?.length < 1) return null;

    const combineTimeRangesForDisplay = (timeRanges) => {
        const combinedRanges = combineTimeRanges(timeRanges);
        return combinedRanges.map((range, i) => (
            <span className="text-xs py-1 px-2 mr-2 rounded-full bg-gray-900 text-white" key={i}>
                {`${convertTo12HourFormat(range.from)} - ${convertTo12HourFormat(range.to)}`}
            </span>
        ));
    };

    return (
        <div className="px-4 py-2 flex justify-between gap-2">
            <div className="flex gap-2">
                {filterOptions.filtering.map((item, index) => (
                    <div key={index} className="flex gap-2">
                        {/* Departure Time Filter */}
                        {item === 'deptime' && filterOptions.depTime.length > 0 && (
                            <span>
                                <div className="flex items-center gap-2 py-1 text-xs">
                                    <label>Filter by Departure Time</label>
                                    <span
                                        className="bg-red-800 text-white px-1 rounded-full cursor-pointer"
                                        onClick={() => removeFilter('deptime')}
                                    >
                                        Clear
                                    </span>
                                </div>
                                {combineTimeRangesForDisplay(filterOptions.depTime)}
                            </span>
                        )}
                        {/* Arrival Time Filter */}
                        {item === 'arrtime' && filterOptions.arrTime.length > 0 && (
                            <span>
                                <div className="flex items-center gap-2 py-1 text-xs">
                                    <label>Filter by Arrival Time</label>
                                    <span
                                        className="bg-red-800 text-white px-1 rounded-full cursor-pointer"
                                        onClick={() => removeFilter('arrtime')}
                                    >
                                        Clear
                                    </span>
                                </div>
                                {combineTimeRangesForDisplay(filterOptions.arrTime)}
                            </span>
                        )}
                        {/* Bus Type Filter */}
                        {item === 'bustype' && filterOptions.busTypes.length > 0 && (
                            <span>
                                <div className="flex items-center gap-2 py-1 text-xs">
                                    <label>Filter by Bus Type</label>
                                    <span
                                        className="bg-red-800 text-white px-1 rounded-full cursor-pointer"
                                        onClick={() => removeFilter('bustype')}
                                    >
                                        Clear
                                    </span>
                                </div>
                                {filterOptions.busTypes.map((bt, i) => (
                                    <span
                                        className="text-xs py-1 px-2 mr-2 rounded-full bg-gray-900 text-white"
                                        key={i}
                                    >
                                        {bt}
                                    </span>
                                ))}
                            </span>
                        )}
                    </div>
                ))}
            </div>
            <div>
                <Button onClick={clearFilters}>Clear Filter</Button>
            </div>
        </div>
    );
};

export default ResetFilter;
