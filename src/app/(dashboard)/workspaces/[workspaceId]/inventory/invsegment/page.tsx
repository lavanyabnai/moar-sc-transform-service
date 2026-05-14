"use client";

import Segmentation from "@/components/endToend/Segmentation";


export default function WorkingCap() {
    return (
     
 <div className="">
                    <div className="w-100 my-2 flex  justify-between p-4 rounded-lg border bg-white">
                    <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-700 to-blue-700 font-display">
                        Inventory Segmentation
                    </h2>
                    <div className="flex items-center justify-end"></div>
                </div>
                    <Segmentation />
                </div>
    );
};