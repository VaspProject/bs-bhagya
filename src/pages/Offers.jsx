import React, { useEffect, useState } from 'react'
import MasterLayout from '../layouts/MasterLayout'
import { Helmet } from 'react-helmet'
import { getData, AppUrl } from "../config/api/utilities";
import { Skeleton } from '@mantine/core';

const Offers = () => {
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBanner = async () => {
            const res = await getData("get/offers/promotional");
            if (res && res.offers?.length > 0) {
                setOffers(res.offers);
            }
            setLoading(false);
        };
        fetchBanner();
    }, []);


    return (
        <MasterLayout>
            <Helmet>
                <title>Carebus - Get impressive offers</title>
                <meta
                    name="description"
                    content="Book bus seats with exciting offers"
                />
                
            </Helmet>

            <div className="min-h-[78vh]">
                <div className="h-[250px] bg-gray-400"></div>
                <div className="m-4">
                    <div className="w-full flex flex-wrap justify-center">
                        {loading ? (
                            <>
                                {Array.from({ length: 4 }).map((_, index) => (
                                    <div className="px-2" key={index}>
                                        <Skeleton
                                            height={200}
                                            width={100}
                                            className="w-full object-cover rounded-md"
                                        />
                                    </div>
                                ))}
                            </>
                        ) : (
                            <>
                                {offers.length < 1
                                    ?
                                    <div className='col-span-4 flex items-center justify-center'>
                                        <p className='py-2 px-4 text-red-500 rounded-md border border-red-500 shadow-sm bg-red-100'>No Offer available</p>
                                    </div>
                                    : offers.map((b_img) => (
                                        <div className={`max-w-[440px] ${b_img.action_url ? 'cursor-pointer px-2' : 'px-2'}`} key={b_img.id}>
                                            <img
                                                src={AppUrl + "/" + b_img.image_url}
                                                alt={`Image ${b_img.id}`}
                                                className="w-full h-auto object-cover rounded-md"
                                            />
                                        </div>
                                    ))}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </MasterLayout>
    )
}

export default Offers