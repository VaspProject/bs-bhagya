import dayjs from 'dayjs';
import React from 'react'
const routes = [
  {from: '506', to: '134', group: '1', name: "Hyderabad to Bangalore Bus"},
  {from: '134', to: '251', group: '1', name: "Bangalore to Chennai Bus"},
  {from: '961', to: '97', group: '1', name: "Mumbai to Aurangabad Bus"},
  {from: '506', to: '1594', group: '1', name: "Hyderabad to Vijayawada Bus"},
  {from: '134', to: '287', group: '1', name: "Bangalore to Coimbatore Bus"},
  {from: '961', to: '512', group: '1', name: "Mumbai to Indore Bus"},
  {from: '506', to: '2092', group: '1', name: "Hyderabad to Tirupathi Bus"},
  {from: '134', to: '961', group: '1', name: "Bangalore to Mumbai Bus"},
  {from: '961', to: '18', group: '1', name: "Mumbai to Ahmedabad Bus"},
  {from: '506', to: '961', group: '1', name: "Hyderabad to Mumbai Bus"},
  {from: '251', to: '134', group: '1', name: "Chennai to Bangalore Bus"},
  {from: '512', to: '184', group: '1', name: "Indore to Bhopal Bus"},
  {from: '506', to: '1604', group: '1', name: "Hyderabad to Visakhapatnam Bus"},
  {from: '251', to: '815', group: '1', name: "Chennai to Madurai Bus"},
  {from: '512', to: '961', group: '1', name: "Indore to Mumbai Bus"},
  {from: '1594', to: '134', group: '1', name: "Vijayawada to Bangalore Bus"},
  {from: '251', to: '287', group: '1', name: "Chennai to Coimbatore Bus"},
  {from: '512', to: '1027', group: '1', name: "Indore to Nashik Bus"},
  {from: '1594', to: '506', group: '1', name: "Vijayawada to Hyderabad Bus"},
  {from: '251', to: '1594', group: '1', name: "Chennai to Vijayawada Bus"},
  {from: '512', to: '18', group: '1', name: "Indore to Ahmedabad Bus"},
  {from: '1594', to: '251', group: '1', name: "Vijayawada to Chennai Bus"},
  {from: '961', to: '1198', group: '1', name: "Mumbai to Pune Bus"},
  {from: '18', to: '961', group: '1', name: "Ahmedabad to Mumbai Bus"},
  {from: '1594', to: '1604', group: '1', name: "Vijayawada to Visakhapatnam Bus"},
  {from: '961', to: '506', group: '1', name: "Mumbai to Hyderabad Bus"},
  {from: '18', to: '528', group: '1', name: "Ahmedabad to Jaipur Bus"},
  {from: '134', to: '506', group: '1', name: "Bangalore to Hyderabad Bus"},
  {from: '961', to: '428', group: '1', name: "Mumbai to Goa Bus"},
  {from: '18', to: '1404    ', group: '1', name: "Ahmedabad to Surat Bus"},
];


const PopularRoutes = () => {
  const travelDate = dayjs(new Date()).format("YYYY-MM-DD");
  const handleClick = (from, to) => {
    const url = `/buses?origin_id=${from}&dest_id=${to}&travel_date=${travelDate}`;
    window.location.href = url;
  }

  return (
    <div>
      <section className="relative bg-gray-50 py-10 ">
        <div className="mx-4 md:mx-8">
          <h2 className="text-xl md:text-3xl font-bold text-gray-700 text-left md:mb-8">Popular Bus Routes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 bg-[f4f4f4] shadow-lg p-10 border">
            <ul className="list-disc pl-5 ml-10 space-y-1 text-gray-600 text-lg">
              {routes.slice(0, 10).map((route, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-500" onClick={() => handleClick(route.from, route.to)}>
                    {route.name}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="list-disc pl-5 space-y-1 text-gray-600 text-lg">
              {routes.slice(10, 20).map((route, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-500" onClick={() => handleClick(route.from, route.to)}>
                    {route.name}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="list-disc pl-5 space-y-1 text-gray-600 text-lg">
              {routes.slice(20).map((route, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-blue-500" onClick={() => handleClick(route.from, route.to)}>
                    {route.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PopularRoutes
