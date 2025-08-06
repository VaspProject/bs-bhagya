import React, { useEffect, useState } from "react";
import { useOperator } from "../../context/OperatorContext";
const generatePolicyDescription = (start, end, refund) => {
  // Handle special cases
  if (refund === "No Cancellation") {
    return "No cancellations are allowed for this booking .";
  }

  if (refund == 100) {
    return `Cancel between ${start} and ${end} hours before departure to get a full refund.`;
  }

  if (refund == 0) {
    return `No refund will be provided if you cancel between ${start} and ${end} hours before the departure.`;
  }

  // Randomly select a template for other cases
  const templates = [
    `Get min ${refund}% refund if you cancel between ${start} and ${end} hours before the departure.`,
    `For a ${refund}% refund, ensure to cancel your booking ${start} to ${end} hours before departure.`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
};

const terms = [
  "Cancellation charges are computed on a per seat basis.",
  "Ticket cannot be cancelled after scheduled bus departure time from the first boarding point",
  "Note: Cancellation charges mentioned above are excluding GST",
  "For group bookings cancellation of individual seats is not allowed",
];

const Policies = (props) => {
  const { getOperator } = useOperator();
  const [operator, setOperator] = useState(null);
  const { data } = props;
  const [items, setItems] = useState([]);
  const [fares, setFares] = useState([]);
  const [cancellationDetails, setCancellationDetails] = useState([]);

  useEffect(() => {
    if (operator && data?.is_cancellable) {
      let policy_str = operator.cancellation_policies;

      let policyParts = policy_str.split(",");
      let itemsArray = policyParts.map((part) => {
        let [hours, refund] = part.split("|");
        let [start, end] = hours.split("-");
        return generatePolicyDescription(start, end, refund);
      });
      setItems(itemsArray);

      // Parse cancellation details for table
      let detailsArray = policyParts.map((part) => {
        let [hours, refund] = part.split("|");
        let [start, end] = hours.split("-");
        return { start, end, refund };
      });
      setCancellationDetails(detailsArray);
    }

    if (data?.fare_str) {
      const fareParts = data.fare_str.split(",");
      const faresArray = fareParts.map((fare) => {
        const [type, price] = fare.split(":");
        return { type, price: parseFloat(price) };
      });
      setFares(faresArray);
    }
  }, [operator]);

  useEffect(() => {
    if (data) {
      let opx = getOperator(data.travel_id);
      if (opx) {
        setOperator(opx);
      }
    }
  }, [data]);

  return (
    <div
      className={`expandable-section mt-4 p-4 min-h-[200px] border-t-2 border-t-gray-300 bg-gray-50 overflow-y-auto`}
    >
      <h2 className="text-lg font-semibold mb-4">Cancellation Policies</h2>
      <div className="text-sm mb-2">
        <ul className="list-disc list-inside">
          {items && items.length > 0
            ? items.map((item_str, i) => <li key={i}>{item_str}</li>)
            : "No Policies available for this operator"}
        </ul>
      </div>
      <div className="grid md:grid-cols-2 gap-2">
        <div className="mt-4">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100 text-xs">
                <th className="border border-gray-300 p-2 text-left">
                  Cancellation Time (Hours)
                </th>
                <th className="border border-gray-300 p-2 text-left">
                  Cancellation Charges
                </th>
              </tr>
            </thead>
            <tbody>
              {cancellationDetails && cancellationDetails.length > 0 ? (
                cancellationDetails.map((detail, i) => (
                  <tr key={i} className="hover:bg-gray-50 text-xs">
                    <td className="border border-gray-300 p-2">{` ${detail.start} and ${detail.end} hours before the departure.`}</td>
                    <td className="border border-gray-300 p-2">
                      {fares &&
                        (() => {
                          if (isNaN(detail.refund)) {
                            return detail.refund;
                          }
                          const discountedPrices = fares.map(
                            (fare) =>
                              `₹ ${(fare.price * (detail.refund / 100)).toFixed(
                                2
                              )}`
                          );
                          const uniquePrices = [...new Set(discountedPrices)];
                          return uniquePrices.join(" / ");
                        })()}
                      {!isNaN(detail.refund) && `(${detail.refund}%)`}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="2"
                    className="border border-gray-300 p-2 text-center"
                  >
                    No Policies available for this operator
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 mt-4 text-xs bg-slate-100 rounded-md">
          <ul className="list-disc list-inside">
            {terms.length && terms.map((trm, i) => <li key={i}>{trm}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Policies;
