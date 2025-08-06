import React from 'react';


const TicketPolicies = () => {
    return (
        <div className="w-full flex flex-col gap-2 items-center p-4">
            {/* terms */}
            <div className="keep-together w-full flex flex-col bg-[#e6f5ff] text-gray-800 text-sm py-5 px-4 text-justify gap-2">
                <p className="font-bold text-lg">Terms and conditions</p>
                <p>
                    1. Mode of payment - account transfer should be going on for 24
                    hours to bus owner's account.
                </p>
                <p>
                    2. Commission- -if per ticket price is above 1000 Rs than Carebus
                    service pvt limited will get 8% commission. -if per ticket price is
                    below or till 1000 Rs than Carebus service pvt limited will get 10%
                    commission.
                </p>
                <p>
                    3. Carebus shall not be responsible for any act or actions of
                    co-travelers, co- passengers which may result in injury, damage to
                    the life or property of the bus.
                </p>
                <p>
                    4. If the seats of the bus are torn, or damaged by the passengers or
                    any other passengers in the bus than care bus is responsible for the
                    damage of bus property.
                </p>
                <p>
                    5. Carebus is not responsible incase the driver does not have his
                    driving license issued by the appropriate authority of India.
                </p>
                <p>
                    6. Incase the vehicle is not in working condition, the bus owner
                    should maintain the bus and solve the problem.
                </p>
                <p>
                    7. The driver should keep all the necessary documents including
                    driving license, RC, insurances, pollution under control
                    certificate, voter id, pan card, etc. in the vehicle at all the time
                    of the trips. If he does not keep them with him, in any case or
                    problem Carebus will not be responsible for this.
                </p>
                <p>
                    8. Driver should report if any suspicious behaviors by any of the
                    passengers to the bus authorities and solve the problem, as Carebus
                    will not solve it.
                </p>
                <p>
                    9. If the driver drink while driving, care bus will not be
                    responsible for it.
                </p>
                <p>
                    10. If there is any kind of accident, deaths, loss than Carebus will
                    be not responsible for it.
                </p>

                <p>
                    11. If incase the bus stop working in the middle of the trip due to
                    mechanical problem than it is the duty of the bus owner to help the
                    customers to complete the trip as Carebus will be not responsible
                    for it.
                </p>
                <p>
                    12. Bus authority shall at all the times maintain the buses in a
                    good condition, safe, and clean operating order, regard and
                    condition.
                </p>
                <p>
                    13. Carebus will pay all amounts due within 30 days of invoice date
                    to bus owner.
                </p>
                <p>
                    14. All the payments will be done by us to the bus owner within 24
                    hours in the bus owner's account.
                </p>
                <p>
                    15. If the seats are booked by the customers through Carebus app and
                    website than it is necessary every passenger must get their
                    respective seats.
                </p>
                <p>
                    16. If the bus owner wants to leave Carebus service private limited
                    partnership, he could do this after the customers have complete the
                    trip in that bus which was booked through Carebus app or mobile
                    website. And if he wants to leave Carebus service private limited
                    partnership he should inform it before one month.
                </p>
            </div>

            {/* refund policy */}
            <div className="keep-together w-full flex flex-col bg-[#e6f5ff] text-gray-800 text-sm py-5 px-4 text-justify gap-4">
                <p className="font-bold text-lg">Refund Policy</p>

                <p>
                    1. Refunds for canceled tickets are sent to the user's bank account,
                    debit or credit depending on how the tickets were purchased.
                </p>

                <p>
                    2. When tickets are canceled, all refunds are handled automatically.
                    This money may not be credited to your account or card by your bank
                    for 5-7 business days.
                </p>

                <p>
                    3. We kindly ask you to send an email to{" "}
                    <span className="font-bold">admin@carebus.in</span>
                    with the ticket details/order details and credit/debit/Wallet
                    statement (in PDF format) from the date of booking to the present if
                    the refund money is not credited to your account within 7 working
                    days of the date of the refund. We will give you the assistance you
                    need to have the refund money credited back to your account.
                </p>

                <p>
                    4. Passengers who <span className="font-bold">"No-Show"</span>{" "}
                    (i.e., fail to arrive at the designated boarding location by the
                    deadline) will not be issued a refund.
                </p>

                <p>
                    5. If the passenger cancels the ticket, any transaction fees or
                    ticket delivery fees collected will{" "}
                    <span className="font-bold">not</span> be returned.
                </p>

                <p>
                    6. The provisions and amenities listed on{" "}
                    <span className="font-bold">carebus.in</span>, such as video, air
                    conditioning, water bottle, and other services, are there to assist
                    you in making an informed choice. Any refunds or claims resulting
                    from the non-operation or absence of these services must be resolved
                    directly with the bus service provider.
                </p>
            </div>

            {/* cancellation policy */}
            <div className="keep-together w-full flex flex-col bg-[#e6f5ff] text-gray-800 text-sm py-5 px-4 text-justify gap-4">
                <p className="font-bold text-lg">Cancellation Policy</p>
                <p>
                    1. Each bus partner has distinct cancellation policies that are
                    established by the bus partner themselves. These terms are displayed
                    during the booking process as well as on the printed ticket and
                    email confirmation.
                </p>
                <p>
                    2. The deadline for canceling a bus ticket is determined by the time
                    of the bus, the time at the boarding location, or the time at the
                    bus origin. For instance, if the bus is planned to leave Origin
                    Place at 4 PM, arrive in your chosen en route city at 8 PM, and
                    arrive at your chosen boarding point at 8:15 PM, then the bus's
                    origin start time is 4 PM, its arrival time at 8 PM, and its arrival
                    time at 8:15 PM, respectively.
                </p>
                <p>
                    3. Please review the cancellation policies listed next to each bus
                    on the search page.
                </p>
                <p>4. Online ticket purchases should only be canceled online.</p>
                <p>
                    5. In addition to what the bus partner charges for each canceled
                    seat, Carebus (carebus.in) will charge Rs. 5 as a cancellation fee.
                </p>
                <p>
                    6. The lower fare is not subject to cancellation fees; only the
                    regular fare is. The collected/discounted fare is reduced by the
                    cancellation fees, and the remaining amount is returned. [For
                    instance: If your discounted fare is Rs. 900 and your original
                    ticket fare is Rs. 1000, the cancellation fees are based on the
                    original fare, or Rs. 1000. In this case, your refund would be Rs.
                    900 - 100 - 5 = Rs. 795 if the cancellation fees are 10%.]
                </p>
                <p>
                    7. Some bus partners are amenable to partial cancellation. Please
                    review the ticket's cancellation terms.
                </p>
                <p>
                    8. After a ticket is confirmed, it cannot be postponed or delayed.
                </p>
                <p>
                    9. The insurance premium is not refundable in the event that a
                    ticket is canceled.
                </p>
                <p>
                    10. Service fees and service tax are not refundable for canceled
                    tickets or services.
                </p>
            </div>

            {/* privacy policy */}
            <div className=" keep-together w-full flex flex-col bg-[#e6f5ff] text-gray-800 text-sm py-5 px-4 text-justify gap-4">
                <p className="font-bold text-lg">Privacy Policy</p>

                <p>
                    Carebus maintains a guarded and secured list of privacy terms for
                    its users so that the users feel complacent in using the services
                    provided by Carebus. The privacy terms will apply to all users who
                    avail or browse about any of the services provided in Carebus
                    website or mobile application. Users are kindly recommended to
                    thoroughly go through the entire privacy terms and provide their
                    consent to agree with it accordingly.
                </p>

                <p>
                    1. All the data that the user shares with Carebus or with the third
                    parties involved with Carebus are handled and processed in India
                    itself. The users are required to provide their consent to do so. A
                    user can also choose to withdraw its consent to allow Carebus or the
                    third parties to process its information. He can do so by providing
                    an email to Carebus. Upon withdrawing its content, Carebus may not
                    be able to extend its services or part of its services to the user
                    due to lack of user's personal information. To book a journey with
                    Carebus, certain basic user details are required like name, gender,
                    contact details, location etc. In the absence of such information,
                    Carebus is unable to permit a user to book a journey with them.
                </p>

                <p>
                    2. Kindly note that Carebus mandatorily requires certain user
                    information so that they are in a position to assist users in
                    availing their services. This information is required by Carebus to
                    fulfill its own legal obligations in addition to fulfilling the
                    obligations towards the third parties involved with Carebus. Only
                    that user information is available with Carebus which the users
                    provide themselves while registering with Carebus or other
                    significant information. During user registration, users furnish
                    their details to Carebus like name, age, gender, location, email
                    address, banking details, etc. In addition to this, Carebus
                    maintains and stores certain other user information like past
                    transactional history, password and email addresses used in relation
                    to Carebus services, user's social media information from linked
                    accounts, and other traveler's information booked from the user's
                    account.
                </p>

                <p>
                    3. The user's personal information is collected by Carebus whilst
                    booking services with them. Basic user details like name, gender,
                    age, location, and banking details are collected during booking. If
                    a particular user books a journey with Carebus for another traveler
                    other than the user, that particular traveler's information is also
                    stored with Carebus. The users can provide their consent to Carebus
                    to store such information. Carebus utilizes the user information for
                    a number of purposes like keeping the users informed about their
                    bookings, enabling Carebus's customer service to contact the user,
                    optimizing website and mobile app content as per user's preferences,
                    requesting users to review any product or services provided by
                    Carebus, and validating, authenticating, and securing the user's
                    account from any misuse or loss of information.
                </p>

                <p>
                    Also, Carebus frequently conducts polls and surveys online and
                    offline to improve their services. It is completely up to the users
                    whether they wish to participate in such surveys. All the
                    information collected from such surveys is used by Carebus to refine
                    and upgrade their content, features, and services to enhance user
                    experience with Carebus. All the user information collected by
                    Carebus is kept anonymous. Users can also share their experiences
                    with Carebus by reviewing their services. Users are also provided
                    with an option to ask questions about the services provided by
                    Carebus or they can answer the questions posted by other users.
                    Carebus may also hire third parties to collect feedback from its
                    users about past experiences. Although participation in such
                    feedback is completely optional, users may still receive email or
                    SMS notifications inviting them to participate.
                </p>

                <p>
                    Finally, user information can also be collected by Carebus through
                    marketing initiatives and programs. These are conducted by Carebus
                    to understand user behavior and preferences and modify their
                    services accordingly. Contests are also held by Carebus where users
                    can win exciting travel prizes and offers. When a user wins a
                    reward, Carebus may share the user's details with a third party who
                    is obliged to fulfill the reward on behalf of Carebus. To
                    participate in such contests, users are required to provide their
                    contact information and must also answer certain survey questions.
                    Registered Carebus users frequently receive email or SMS
                    notifications regarding price sales in bus tickets, new offers, new
                    services, or new travel packages. In addition to this, users may
                    also receive marketing emails and promotions informing them about
                    special deals.
                </p>

                <p>
                    4. All user information is stored in Carebus's server as long as
                    Carebus requires it for various purposes as mentioned in this
                    policy. User information may be stored in the server for a longer
                    duration if required for any legal, regulatory, tax, or accounting
                    requirements.
                </p>

                <p>
                    5. Users may kindly note that Carebus uses cookies on their website
                    to optimize the website as per user preferences. Cookies are also
                    used to display advertisements that may be of particular interest to
                    users. These cookies may be placed by Carebus or Carebus may hire
                    other third parties to do so. Any user information, if collected by
                    cookies, is kept completely anonymous. If any user chooses to
                    disable the cookies displayed on Carebus's website, some of
                    Carebus's features may be disabled for the user.
                </p>

                <p>
                    Users may also note that as they log in to the Carebus website,
                    their session data also gets logged. This session data may include
                    IP address, operating system, type of software, or any other
                    activities the user involves in while browsing the Carebus website.
                    Carebus collects such session data to understand user preferences,
                    browsing behavior, and the performance of Carebus's servers. No
                    personal information is collected during this process.
                </p>

                <p>
                    6. Carebus may share user information with service providers like
                    hotels, bus service providers, car rentals, or any other partners
                    associated with Carebus in providing services to users. Users
                    provide their consent to share their information with service
                    providers while booking with Carebus. Carebus does not entertain any
                    misuse of user information by such service providers. If service
                    providers misuse user information, Carebus does not hold any
                    responsibility for it. Carebus advises users to go through the
                    service provider's privacy policy in detail before availing of any
                    service from them.
                </p>

                <p>
                    Secondly, Carebus is eligible to share users' personal information
                    with any of its affiliates or business partners. Such partners are
                    responsible for inquiring about Carebus's products or services so
                    that they can update how Carebus can best serve their users. Some
                    third parties are also hired by Carebus to perform certain tasks on
                    behalf of Carebus. Such third parties may also be shared certain
                    user information if required by Carebus. Certain unidentified
                    personal information may also be used by Carebus to upgrade their
                    services.
                </p>

                <p>
                    Thirdly, Carebus is obliged to share users' personal information
                    with their associated partners to facilitate smooth service
                    functioning. If in the future, Carebus's assets are acquired by
                    another entity, all the user information is also automatically
                    transferred to the new owner. In addition to this, if Carebus
                    decides someday to sell, hand over, or expand any part or all of its
                    business, then all user information will also be automatically
                    transferred. Finally, Carebus may also employ users' information in
                    law-related circumstances, to conduct its business efficiently,
                    secure its internal system, or protect its rights.
                </p>

                <p>
                    7. Registered users frequently receive notifications and updates
                    from Carebus related to new services, new features, or discounts.
                    The user can choose to stop receiving such updates by unsubscribing.
                    As a user installs the Carebus app, certain permissions are asked
                    from the user to ensure its smooth functioning. These permissions
                    are mentioned below:
                </p>

                <p className="font-semibold">Permissions in Android Mobile:</p>

                <div className="pl-5">
                    <p>1. Contacts: Allows users to call a contact directly from the Carebus app and share travel details.</p>
                    <p>2. Phone: Enables users to contact bus drivers, hotels, and cab operators easily from the app.</p>
                    <p>3. Calendar: Adds travel plans to the user's calendar for easy scheduling.</p>
                    <p>4. Camera: Allows users to take photos of buses or locations for uploading reviews.</p>
                    <p>5. Photo/Media/Files: Enables users to save and upload media files while reviewing services.</p>
                    <p>6. Device: Collects device information like OS version, mobile network, and preferred language.</p>
                    <p>7. Location: Provides updates on special deals in the user's area and allows bus tracking.</p>
                    <p>8. Identity: Auto-fills the user's email during registration and sends updates on offers and services.</p>
                    <p>9. SMS: Facilitates mobile number verification and auto-fills OTP during registration.</p>
                </div>

                <p className="font-semibold">Permissions in iOS Mobile:</p>

                <div className="pl-5">
                    <p>1. Contacts: Allows users to call a contact directly from the Carebus app and share travel details.</p>
                    <p>2. Location: Provides updates on special deals in the user's area and allows bus tracking.</p>
                    <p>3. Photo/Media/Files: Enables users to save and upload media files while reviewing services.</p>
                    <p>4. Calendar: Adds travel plans to the user's calendar for easy scheduling.</p>
                    <p>5. Camera: Allows users to take photos of buses or locations for uploading reviews.</p>
                    <p>6. Notifications: Sends regular email or SMS updates on new offers, features, and services.</p>
                </div>

                <p>
                    Kindly note that users have to be atleast 18 years or above to avail
                    any services from Carebus.
                </p>
                <p>
                    9. To improve efficiency and security, Carebus updates its privacy
                    policy from time to time. Users will be duly notified by Carebus
                    when such an update happens.
                </p>
                <p>
                    10. Users can access, change or delete their personal information
                    anytime by logging into their account.
                </p>
            </div>
        </div>
    );
}


export default TicketPolicies;