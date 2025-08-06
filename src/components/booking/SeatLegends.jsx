import React from 'react'
import SingleSeat from '../icons/SingleSeat';
import SleeperSeat from '../icons/Sleeper';

const SeatLegends = () => {

    return (
        <div className="max-w-[500px] flex flex-col justify-between items-start">
            <div className="flex items-center mb-5">
                <h1 className="font-bold text-gray-500 text-xl">Legends</h1>
            </div>

            <table className="text-sm w-full border border-gray-200">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 text-start">Type</th>
                        <th className="px-4 py-2">Seater</th>
                        <th className="px-4 py-2">Sleeper</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-gray-200">
                        <td className="px-4 py-2">Available</td>
                        <td className="px-4 py-2">
                            <SingleSeat
                                isLadies={false}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={true}
                                onClick={null}
                                title={`Available`}
                            />
                        </td>
                        <td className="px-4 py-2">
                            <SleeperSeat
                                isLadies={false}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={true}
                                onClick={null}
                                title={`Available`}
                            />
                        </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                        <td className="px-4 py-2">Already Booked</td>
                        <td className="px-4 py-2">
                            <SingleSeat
                                isLadies={false}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={false}
                                onClick={null}
                                title={`Unavailable`}
                            />
                        </td>
                        <td className="px-4 py-2">
                            <SleeperSeat
                                isLadies={false}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={false}
                                onClick={null}
                                title={`Unavailable`}
                            />
                        </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                        <td className="px-4 py-2">Available for female passenger</td>
                        <td className="px-4 py-2">
                            <SingleSeat
                                isLadies={true}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={true}
                                onClick={null}
                                title={`Available`}
                                className="text-xs"
                            />
                        </td>
                        <td className="px-4 py-2">
                            <SleeperSeat
                                isLadies={true}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={true}
                                onClick={null}
                                title={`Available`}
                            />
                        </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                        <td className="px-4 py-2">Booked by female passenger</td>
                        <td className="px-4 py-2">
                            <SingleSeat
                                isLadies={true}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={false}
                                onClick={null}
                                title={`Unavailable`}
                            />
                        </td>
                        <td className="px-4 py-2">
                            <SleeperSeat
                                isLadies={true}
                                isGents={false}
                                isSelected={false}
                                indicated={false}
                                isAvailable={false}
                                onClick={null}
                                title={`Unavailable`}
                            />
                        </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                        <td className="px-4 py-2">Available for male passenger</td>
                        <td className="px-4 py-2">
                            <SingleSeat
                                isLadies={false}
                                isGents={true}
                                isSelected={false}
                                indicated={false}
                                isAvailable={true}
                                onClick={null}
                                title={`Available`}
                            />
                        </td>
                        <td className="px-4 py-2">
                            <SleeperSeat
                                isLadies={false}
                                isGents={true}
                                isSelected={false}
                                indicated={false}
                                isAvailable={true}
                                onClick={null}
                                title={`Available`}
                            />
                        </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                        <td className="px-4 py-2">Booked by male passenger</td>
                        <td className="px-4 py-2">
                            <SingleSeat
                                isLadies={false}
                                isGents={true}
                                isSelected={false}
                                indicated={false}
                                isAvailable={false}
                                onClick={null}
                                title={`Unavailable`}
                            />
                        </td>
                        <td className="px-4 py-2">
                            <SleeperSeat
                                isLadies={false}
                                isGents={true}
                                isSelected={false}
                                indicated={false}
                                isAvailable={false}
                                onClick={null}
                                title={`Unavailable`}
                            />
                        </td>
                    </tr>
                </tbody>
            </table>

        </div>
    );
}

export default SeatLegends