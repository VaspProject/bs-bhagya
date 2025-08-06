import React, { useEffect, useState } from 'react'
import { useSchedule } from '../../context/ScheduleContext';

const formatedTime = (timestr) => {
    const [hours, minutes] = timestr.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    return `${formattedHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

const PDPoints = ({ data }) => {
    const { stages } = useSchedule();
    const [pickups, setPickups] = useState([]);
    const [dropoffs, setDropoffs] = useState([]);



    useEffect(() => {
        if (data && stages) {
            let bs = data.boarding_stages;
            let ds = data.dropoff_stages;

            if (bs) {
                const pickupPoints = bs.split(',').map(stage => {
                    const [stageId, time] = stage.split('|');
                    return {
                        id: parseInt(stageId),
                        point: stages[stageId] || 'Unknown Location',
                        time: formatedTime(time)
                    };
                });
                setPickups(pickupPoints);
            }

            if (ds) {
                const dropoffPoints = ds.split(',').map(stage => {
                    const [stageId, time] = stage.split('|');
                    return {
                        id: parseInt(stageId),
                        point: stages[stageId] || 'Unknown Location',
                        time: formatedTime(time)
                    };
                });
                setDropoffs(dropoffPoints);
            }
        }
       
    }, [data, stages]);



    return (
        <div className={`expandable-section mt-4 p-4 border-t-2 border-t-gray-300 bg-gray-50`}>
            <div className="pickup-row grid grid-cols-2 gap-2 mb-4">
                <div className="p-2">
                    <h2 className="text-md font-semibold mb-2">Boarding Points</h2>
                    <div className="overflow-y-auto max-h-[200px]">
                        {pickups && pickups.length ? pickups.map(pu => (
                            <div key={pu.id} className="flex mb-2 gap-2 border cursor-pointer rounded-full overflow-hidden shadow-xs hover:shadow-md text-xs font-semibold">
                                <p className="bg-gray-800 text-gray-100 px-4 py-2">{pu.time}</p>
                                <p className="text-gray-600 py-2">{pu.point}</p>
                            </div>
                        )) : ''}
                    </div>
                    
                </div>
                {/* Dropping Points */}
                <div className="p-2">
                    <h2 className="text-md font-semibold mb-2">Dropping Points</h2>
                    <div className="overflow-y-auto max-h-[200px]">
                        {dropoffs && dropoffs.length ? dropoffs.map(dr => (
                            <div key={dr.id} className="flex mb-2 gap-2 border cursor-pointer rounded-full overflow-hidden shadow-xs hover:shadow-md text-xs font-semibold">
                                <p className="bg-gray-800 text-gray-100 px-4 py-2">{dr.time}</p>
                                <p className="text-gray-600 py-2">{dr.point}</p>
                            </div>
                        )) : ''}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PDPoints