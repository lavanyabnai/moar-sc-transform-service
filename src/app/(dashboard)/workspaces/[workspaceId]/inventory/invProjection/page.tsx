"use client";

import InventoryProjectionTable from "@/components/WorkingCap/InventoryProjection"

export default function InventoryProjection() {
    return (
        <div className="h-full">
            <div className="w-100 my-2 flex  justify-between p-4 rounded-lg border bg-white">
                    <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-700 to-blue-700 font-display">
                        Inventory Projection
                    </h2>
                    <div className="flex items-center justify-end"></div>
                </div>
                    <InventoryProjectionTable />
        </div>
    );
};