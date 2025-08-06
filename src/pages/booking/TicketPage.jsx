import React from 'react'
import MasterLayout from '../../layouts/MasterLayout';
import { useParams } from 'react-router-dom';
import TicketDetails from '../../components/booking/ticket/TicketDetails';


const TicketPage = () => {
  const { ticket } = useParams();

  return (
    <MasterLayout>
      <div className="printable">
        <TicketDetails ticket={ticket} />
      </div>
    </MasterLayout>
  )
}

export default TicketPage

