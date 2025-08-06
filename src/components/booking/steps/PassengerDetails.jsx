import React, { useState, useRef, useMemo } from "react";
import { useBooking } from "../../../context/BookingContext";
import {
  Checkbox,
  Group,
  NumberInput,
  Radio,
  Select,
  Stack,
  TextInput,
  Divider,
  Card,
} from "@mantine/core";
import { MailIcon, UserCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSchedule } from "../../../context/ScheduleContext";
import { useAuth } from "../../../context/AuthContext";
import { postData } from "../../../config/api/utilities";

const statesList = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];


const jsonToObjectFormatter = (json_str) => {
  try {
    const parsedObj = JSON.parse(json_str);
    return parsedObj;
  } catch (error) {
    console.error("Invalid JSON:", error);
    return null;
  }
};

const PassengerDetails = () => {
  const [blocked, setBlocked] = useState(false);
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const { bookingDetails } = useBooking();
  const { stages } = useSchedule();

  const navigate = useNavigate();

  const [passengers, setPassengers] = useState([]);
  const [contactInfo, setContactInfo] = useState({
    email: user?.email || '',
    phone: user?.phone || '',
    emergency_name: user?.name || '',
    whatsappUpdate: false,
    gst: {
      checked: false,
      gstin: "",
      businessName: "",
      businessAddress: "",
      businessEmail: "",
    },
  });

  const [additionalInfo, setAdditionalInfo] = useState({
    assurance: "no",
    donation: false,
  });

  const nameRefs = useRef([]);
  const ageRefs = useRef([]);
  const stateRefs = useRef([]);
  const emailRef = useRef('');
  const phoneRef = useRef('');
  const emergencyNameRef = useRef('');
  const gstinRef = useRef('');
  const businessNameRef = useRef('');
  const businessAddressRef = useRef('');
  const businessEmailRef = useRef('');

  const handlePassengerChange = (index, field, value) => {
    let seat = bookingDetails.selectedSeats[index];

    const updatedPassengers = [...passengers];

    if (!updatedPassengers[index]) updatedPassengers[index] = {};

    if (seat.isLadies && !updatedPassengers[index]['gender']) {
      updatedPassengers[index]['gender'] = "F";
    }

    if (seat.isGents && !updatedPassengers[index]['gender']) {
      updatedPassengers[index]['gender'] = "M";
    }

    updatedPassengers[index][field] = value;
    if (!updatedPassengers[index]['seat']) updatedPassengers[index]['seat'] = bookingDetails.selectedSeats[index];

    setPassengers(updatedPassengers);

    console.log(updatedPassengers);

  };

  const handleContactChange = (field, value) => {
    setContactInfo((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    let isValid = true;

    passengers.forEach((passenger, index) => {
      if (!passenger.name) {
        nameRefs.current[index].focus();
        isValid = false;
      }
      if (!passenger.age) {
        ageRefs.current[index].focus();
        isValid = false;
      }
    });

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactInfo.email || !emailRegex.test(contactInfo.email)) {
      emailRef.current.focus();
      isValid = false;
    }

    const phoneRegex = /^\d{10}$/;
    if (!contactInfo.phone || !phoneRegex.test(contactInfo.phone)) {
      phoneRef.current.focus();
      isValid = false;
    }

    if (!contactInfo.emergency_name) {
      emergencyNameRef.current.focus();
      isValid = false;
    }

    if (contactInfo.gst.checked) {
      if (!contactInfo.gst.gstin) {
        gstinRef.current.focus();
        isValid = false;
      }
      if (!contactInfo.gst.businessName) {
        businessNameRef.current.focus();
        isValid = false;
      }
      if (!contactInfo.gst.businessAddress) {
        businessAddressRef.current.focus();
        isValid = false;
      }
      if (!contactInfo.gst.businessEmail) {
        businessEmailRef.current.focus();
        isValid = false;
      }
    }

    if (!bookingDetails.selectedSeats.length) {
      alert("No seats selected!");
      isValid = false;
    }

    return isValid;
  };

  const fareDetails = useMemo(() => {
    if (!bookingDetails.selectedSeats) return;
    return bookingDetails.selectedSeats.reduce((acc, item) => {
      acc.fare += parseFloat(item.price) || 0;
      acc.serviceTax += parseFloat(item.gst) || 0;
      return acc;
    }, {
      fare: 0,
      serviceTax: 0,
    });
  }, [bookingDetails]);

  const handleProceed = async () => {
    // setBlocked(true);
    // return; // stopped payment/booking to check some info in live api 
    setLoading(true);
    localStorage.removeItem('bookingInfo');
    if (!validateForm()) {
      alert("Fill required options to proceed!");
      setLoading(false);
      return;
    }

    let seatInfo = passengers.map((p, index) => ({
      seat_number: p.seat.number,
      fare: p.seat.price,
      title: p.gender == 'f' ? 'Ms ' : 'Mr.',
      name: p.name,
      age: p.age,
      sex: p.gender || 'M',
      is_primary: index === 0,
      id_card_type: '',
      id_card_number: '',
      id_card_issued_by: ''
    }));

    let bookingInfo = {
      stages: stages,
      pickupPoint: bookingDetails.pickupPoint,
      dropOffPoint: bookingDetails.dropOffPoint,
      selectedSeats: bookingDetails.selectedSeats,
      totalPrice: fareDetails.fare,
      totalGST: fareDetails.serviceTax,
      schedule: {
        id: bookingDetails.schedule.id,
        travels_name: bookingDetails.schedule.travels_name,
        bus_type: bookingDetails.schedule.bus_type,
        origin_id: bookingDetails.schedule.origin_id,
        destination_id: bookingDetails.schedule.destination_id,
        travel_date: bookingDetails.schedule.travel_date,
      },
      seat_detail: seatInfo,
      contact_detail: {
        mobile_number: contactInfo.phone,
        emergency_name: contactInfo.emergency_name,
        email: contactInfo.email,
      },
      customer_company_gst: {
        name: contactInfo.gst?.businessName,
        gst_id: contactInfo.gst?.gstin,
        address: contactInfo.gst?.businessAddress,
        email: contactInfo.gst?.businessEmail,
      },
      assurance: additionalInfo.assurance,
      donation: additionalInfo.donation,
      status: 0
    }

    initTentativeBooking(bookingInfo)
  };

  const initTentativeBooking = async (data) => {
    setLoading(true);

    const gds_Data = {
      book_ticket: {
        seat_details: {
          seat_detail: data.seat_detail.map((seat) => ({
            seat_number: String(seat.seat_number),
            fare: String(seat.fare),
            title: String(seat.title || (seat.sex == "M" ? "Mr." : "Ms.")),
            name: String(seat.name),
            age: String(seat.age),
            sex: String(seat.sex),
            is_primary: String(seat.is_primary),
            id_card_type: String(seat.id_card_type),
            id_card_number: String(seat.id_card_number),
            id_card_issued_by: String(seat.id_card_issued_by),
          })),
        },
        contact_detail: {
          mobile_number: String(contactInfo.phone),
          emergency_name: String(contactInfo.emergency_name),
          email: String(contactInfo.email),
        },
      },
      origin_id: String(data.schedule.origin_id),
      destination_id: String(data.schedule.destination_id),
      boarding_at: String(data.pickupPoint),
      drop_of: String(data.dropOffPoint),
      no_of_seats: String(passengers.length),
      travel_date: String(data.schedule.travel_date),
      customer_company_gst: {
        name: String(contactInfo.gst?.businessName),
        gst_id: String(contactInfo.gst?.gstin),
        address: String(contactInfo.gst?.businessAddress),
      },
    };

    try {
      const gdsresponse = await postData(
        `tentative_booking/${data.schedule.id}`,
        JSON.stringify(gds_Data)
      );

      let parsed = jsonToObjectFormatter(gdsresponse);
      if (!parsed.result) {
        alert(parsed.response.message);
        console.error(parsed.response?.message || "Unexpected error in GDS response");
        throw new Error("GDS request failed");
      }

      let seats = parsed.result?.['ticket_details'].seat_fare_details;

      let total_amt = seats.reduce((acc, curr) => acc + curr.seat_detail?.fare, 0);
      let gst_amt = seats.reduce((acc, curr) => acc + curr.seat_detail?.setvice_tax, 0);
      let convenience_charge = seats.reduce((acc, curr) => acc + curr.seat_detail?.convenience_charge, 0);

      const tent_data = {
        schedule_id: data.schedule.id,
        phone: contactInfo.phone,
        origin_id: data.schedule.origin_id,
        destination_id: data.schedule.destination_id,
        boarding_at: data.pickupPoint,
        drop_off: data.dropOffPoint,
        no_of_seats: passengers.length,
        travel_date: data.schedule.travel_date,
        total_amount: data.totalPrice || total_amt,
        total_gst: data.totalGST || gst_amt,
        convenience_charge: convenience_charge,
        seatDetail: data.seat_detail,
        email: contactInfo.email || null,
        contact_person: contactInfo.emergency_name || null,
        gstin: contactInfo.gst?.gstin || null,
        business_name: contactInfo.gst?.businessName || null,
        business_address: contactInfo.gst?.businessAddress || null,
        business_email: contactInfo.gst?.businessEmail || null,
        applied_coupon: '',
        transaction_id: null,
        confirmed: false,
        assurance: additionalInfo.assurance || false,
        donation: additionalInfo.donation || 0,
        operator_pnr: null,
        pnr_number: null,
        ticket_number: null,
        tentative_response: gdsresponse
      };

      const response = await postData('tent/booking/init', tent_data);

      if (response.success) {
        console.log('Stored in db');
      } else {
        console.log(response);
        alert('Unable to process your booking, please try again after 10 minutes !');
        setLoading(false);
        return false;
      }

      const dataStr = JSON.stringify({
        ...data,
        id: response.booking_id || '',
        parsed,
      });

      localStorage.setItem('bookingInfo', dataStr);
      if (parsed.result) {
        navigate('/payment/pay');
        setLoading(false);
      }
      return (parsed.result ? true : false);

    } catch (error) {

      console.error("Error in booking:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!fareDetails) {
    return (
      <>...</>
    )
  };

  return (
    <div className="p-2">
      <Stack spacing="lg">
        <div>
          <div className="flex items-center gap-2">
            <UserCircle2 className="w-6 h-6 text-red-800" />
            <h3 className="text-base font-bold">Passengers Information</h3>
          </div>
          <Divider my="sm" />
          {bookingDetails.selectedSeats?.map((seat, i) => {

            return (
              <Card
                style={{
                  marginBottom: "15px",
                }}
                key={i}
                shadow="sm"
                p="lg"
                radius="md"
                withBorder
              >
                <h4 className="font-bold text-md mb-3">
                  Passenger {i + 1} | Seat {seat.number}
                </h4>
                <Stack spacing="sm">
                  <TextInput
                    label={<span className="text-base font-semibold">Name</span>}
                    placeholder={`Name of Passenger ${i + 1}`}
                    onChange={(e) => handlePassengerChange(i, "name", e.target.value)}
                    ref={(el) => { nameRefs.current[i] = el; }} // Correct usage
                  />
                  <Group grow>
                    <Radio.Group
                      name={`gender-${i}`}
                      label={
                        <span className="text-base font-semibold">Gender</span>
                      }
                      defaultValue={seat.isLadies ? "F" : "M"}
                      onChange={(value) =>
                        handlePassengerChange(i, "gender", value)
                      }
                    >
                      <Group>
                        <Radio value="M" label="Male" disabled={seat.isLadies} checked={seat.isGents} />
                        <Radio value="F" label="Female" disabled={seat.isGents} checked={seat.isLadies} />
                      </Group>
                    </Radio.Group>
                    <NumberInput
                      label={<span className="text-base font-semibold">Age</span>}
                      min={3}
                      placeholder="Age"
                      onChange={(value) => handlePassengerChange(i, "age", value)}
                      ref={(el) => { ageRefs.current[i] = el; }} // Correct usage
                    />
                  </Group>

                  {/* only with first passenger */}
                  {i == 0 ?
                    <Select
                      label={
                        <span className="text-base font-semibold">
                          State of Residence
                        </span>
                      }
                      placeholder="Select a state"
                      data={statesList.map((state) => ({
                        value: state,
                        label: state,
                      }))}
                      onChange={(value) => handlePassengerChange(i, "state", value)}
                      ref={(el) => (stateRefs.current[i] = el)}
                    />
                    :null}
                  </Stack>
              </Card>
            );
          })}
        </div>

        {/* Contact Information */}
        <div>
          <div className="flex items-center gap-2">
            <MailIcon className="w-6 h-6 text-red-800" />
            <h3 className="text-base font-bold">Contact Information</h3>
          </div>
          <Divider my="sm" />
          <Stack spacing="sm">
            <TextInput
              label={<span className="text-base font-semibold">Email</span>}
              value={contactInfo.email}
              onChange={(e) => handleContactChange("email", e.target.value)}
              ref={emailRef}
            />
            <Group>
              <div className="flex w-full gap-2">
                <Select
                  label={<span className="text-base font-semibold">Country Code</span>}
                  className="max-w-[150px]"
                  data={[
                    { value: "+91", label: "+91" },
                    { value: "+880", label: "+880" },
                    { value: "+977", label: "+977" },
                    { value: "+92", label: "+92" },
                    { value: "+975", label: "+975" },
                  ]}
                  value={contactInfo.countryCode || "+91"}
                  onChange={(value) => setContactInfo(prev => ({ ...prev, countryCode: value }))}
                />
                <TextInput
                  className="flex-1"
                  label={<span className="text-base font-semibold">Phone Number</span>}
                  value={contactInfo.phone}
                  onChange={(e) => handleContactChange("phone", e.target.value)}
                  ref={phoneRef}
                />
              </div>
            </Group>
            <TextInput
              label={<span className="text-base font-semibold">Emergency Name</span>}
              value={contactInfo.emergency_name}
              onChange={(e) => handleContactChange("emergency_name", e.target.value)}
              ref={emergencyNameRef}
            />
            <Divider my="sm" />
            <Checkbox
              checked={contactInfo.gst.checked}
              onChange={() => setContactInfo(prev => ({ ...prev, gst: { checked: !prev.gst.checked } }))}
              label="I have a GST number (optional)?"
            />
            {contactInfo.gst?.checked ? (
              <div className="grid grid-cols-2 gap-4">
                <TextInput
                  label={<span className="text-base font-semibold">GSTIN</span>}
                  value={contactInfo.gst.gstin}
                  onChange={(e) => setContactInfo(prev => ({
                    ...prev,
                    gst: {
                      ...prev.gst,
                      gstin: e.target.value
                    }
                  }))}
                  ref={gstinRef}
                />
                <TextInput
                  label={<span className="text-base font-semibold">Business Name</span>}
                  value={contactInfo.gst.businessName}
                  onChange={(e) => setContactInfo(prev => ({
                    ...prev,
                    gst: {
                      ...prev.gst,
                      businessName: e.target.value
                    }
                  }))}
                  ref={businessNameRef}
                />
                <TextInput
                  label={<span className="text-base font-semibold">Business Address</span>}
                  value={contactInfo.gst.businessAddress}
                  onChange={(e) => setContactInfo(prev => ({
                    ...prev,
                    gst: {
                      ...prev.gst,
                      businessAddress: e.target.value
                    }
                  }))}
                  ref={businessAddressRef}
                />
                <TextInput
                  label={<span className="text-base font-semibold">Business Email</span>}
                  value={contactInfo.gst.businessEmail}
                  onChange={(e) => setContactInfo(prev => ({
                    ...prev,
                    gst: {
                      ...prev.gst,
                      businessEmail: e.target.value
                    }
                  }))}
                  ref={businessEmailRef}
                />
              </div>
            ) : null}
          </Stack>
        </div>

        {/* Footer */}
        {blocked ? <span className="text-xs text-red-900 bg-red-300 px-8 py-2">Blocked for Security reasons</span> : null}
        <div className="sticky bottom-0 bg-white py-4 flex justify-between items-center">
          <div>
            <h4 className="text-xl font-bold">
              Total: ₹{Math.round(fareDetails.fare)}
            </h4>
            <span className="text-sm text-gray-500">(*Excluding GST)</span>
          </div>

          <button
            className={`text-white ${loading ? 'bg-gradient-to-r from-red-600 to-red-700 animate-pulse' : 'bg-red-600 hover:bg-red-700'} px-4 py-2`}
            onClick={handleProceed}
            disabled={loading || blocked}
          >
            Proceed to Pay
          </button>
        </div>

      </Stack>
    </div>
  );
};

export default PassengerDetails;
