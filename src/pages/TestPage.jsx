import React, { useEffect, useState } from 'react'
import SeatLayouts from '../components/booking/SeatLayouts'
import MasterLayout from '../layouts/MasterLayout'
import { useLocation } from 'react-router-dom';
import { getData } from '../config/api/utilities';

const TestPage = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get('id');
    const [schedule, setSchedule] = useState(null);

    useEffect(() => {
        if (!schedule || schedule.id !== id) {
          (async () => {
            console.log("Loading...");
            const sch = await getData(`schedule/${id}`);
            if (sch.result) setSchedule(sch.result);
          })();
        }else{
          console.log(schedule);
        }
      }, [id]);

    return (
        <MasterLayout>
            <div className='flex justify-center items-center flex-col gap-4 min-h-[79vh]'>
                <div className="w-[60%] min-h-[500px] border border-gray-500 p-4">
                  {schedule ? 
                    <SeatLayouts id={schedule.id}/>
                  :
                "not found yet"}
                </div>
            </div>
        </MasterLayout>
    )
}

export default TestPage