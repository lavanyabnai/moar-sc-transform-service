"use client"
import React, { useState } from 'react'
import {  CardTitle } from '@/components/ui/card'
import { AgChartsReact } from 'ag-charts-react'
// import { AgChartOptions } from 'ag-charts-community'
import 'ag-charts-enterprise'
function getData() {
    return [
        { asset: 'Apparel', amount: 18500000 },
        { asset: 'Footwear', amount: 22000000 },
        { asset: 'Accessories', amount: 9500000 },
    ]
}

function getBar() {
    return [
        {
            quarter: "Q1'24",
            Apparel: 3200,
            Footwear: 1800,
            Accessories: 950,
        },
        {
            quarter: "Q2'24",
            Apparel: 4100,
            Footwear: 2200,
            Accessories: 1100,
        },
        {
            quarter: "Q3'24",
            Apparel: 5800,
            Footwear: 3100,
            Accessories: 1400,
        },
        {
            quarter: "Q4'24",
            Apparel: 7200,
            Footwear: 4500,
            Accessories: 2100,
        },
    ]
}

const pie = {
    data: getData(), // Assuming getData() returns the chart data
    theme: 'ag-polychroma',
    series: [
        {
            type: 'pie',
            angleKey: 'amount', // Assuming 'amount' is the key for the data values
            legendItemKey: 'asset',
            sectorLabelKey: 'amount',

            sectorLabel: {
                color: 'white',
                fontWeight: 'bold',
                formatter: ({ value }: { value: number }) => {
                    // Format value to 1M format
                    const valueInMillions = value / 10 ** 6
                    return `$${valueInMillions.toFixed(0)}M` // Format to whole number (1M)
                }, // Format to whole number (1M),
            },
        },
    ],
}

const stackBar = {
    theme: 'ag-polychroma',
    data: getBar(),
    series: [
        {
            type: 'bar',
            xKey: 'quarter',
            yKey: 'Apparel',
            yName: 'Apparel',
            stacked: true,
            label: { enabled: true },
        },
        {
            type: 'bar',
            xKey: 'quarter',
            yKey: 'Footwear',
            yName: 'Footwear',
            stacked: true,
            label: { enabled: true },
        },
        {
            type: 'bar',
            xKey: 'quarter',
            yKey: 'Accessories',
            yName: 'Accessories',
            stacked: true,
            label: { enabled: true },
        },

    ],
}

const dataExcess = [
    { title: 'Slim Fit Jeans', location: 'Dubai Mall', excess: 0.7, percent: 50 },
    { title: 'Floral Maxi Dress', location: 'Mall of Emirates', excess: 0.2, percent: 51 },
    { title: 'Leather Jacket', location: 'Abu Dhabi Mall', excess: 1.2, percent: 81 },
    { title: 'Linen Blazer', location: 'City Centre', excess: 0.3, percent: 25 },
    { title: 'Running Sneakers', location: 'Ibn Battuta', excess: 0.8, percent: 29 },
    { title: 'Ankle Boots', location: 'Mirdif City', excess: 1.7, percent: 8 },
    { title: 'Canvas Tote Bag', location: 'Festival City', excess: 1.3, percent: 98 },
    { title: 'Silk Blouse', location: 'Wafi Mall', excess: 2.0, percent: 2 },
    { title: 'Chino Trousers', location: 'The Pointe', excess: 1.7, percent: 80 },
    { title: 'Oversized Hoodie', location: 'Yas Mall', excess: 1.9, percent: 47 },
    { title: 'Denim Shorts', location: 'Al Wahda Mall', excess: 1.1, percent: 12 },
    { title: 'Wrap Skirt', location: 'Reem Mall', excess: 0.3, percent: 80 },
    { title: 'Polo Shirt', location: 'Mushrif Mall', excess: 1.3, percent: 9 },
    { title: 'Crossbody Bag', location: 'Dalma Mall', excess: 0.9, percent: 45 },
    { title: 'Sunglasses', location: 'Bawabat Al Sharq', excess: 1.9, percent: 23 },
]

export default function InvAnalysis() {
    const [heat] = useState({
        data: dataExcess,
        series: [{
            type: 'treemap',
            labelKey: 'title',
            secondaryLabelKey: 'location',
            sizeKey: 'excess',
            sizeName: 'Excess Inventory',
            colorKey: 'percent',
            colorName: 'Percentage',
            colorRange: ['#155e75', '#0ea5e9'],
            tooltip: {
                renderer: (params: { datum: any }) => ({
                    content: `SKU: ${params.datum.title}\nLocation: ${params.datum.location}\nExcess: ${params.datum.excess}M\nPercentage: ${params.datum.percent}%`,
                }),
            },
        }],
    })
    return (
        <>
            <div className="mt-2 grid grid-cols-3 gap-2">
                <div className=" text-blue-900 rounded-lg border">
                    <div className="space-y-1 p-2 ">
                        <CardTitle className="text-2xl text-center">
                            On Hand Inventory
                        </CardTitle>
                        {/* <p className="text-gray-400 text-sm">Units per month</p> */}
                        <div className="border-b" />
                    </div>

                    <div className="h-[450px]">
                        <AgChartsReact options={pie as any} />
                    </div>
                </div>
                <div className=" text-blue-900 rounded-lg border">
                    <div className="space-y-1 p-2 ">
                        <CardTitle className="text-2xl text-center">
                            Product Lifecycle and Inv Distribution
                        </CardTitle>
                        {/* <p className="text-gray-400 text-sm">Units per month</p> */}
                        <div className="border-b" />
                    </div>

                    <div className="h-[450px]">
                        <AgChartsReact options={stackBar as any} />
                    </div>
                </div>
                <div className=" text-blue-900 rounded-lg border">
                    <div className="space-y-1 p-2 ">
                        <CardTitle className="text-2xl text-center">
                            Inventory Status
                        </CardTitle>
                        {/* <p className="text-gray-400 text-sm">Units per month</p> */}
                        <div className="border-b" />
                    </div>

                    <div className="h-[450px]">
                        <AgChartsReact options={heat as any} />
                    </div>
                </div>
            </div>
        </>
    )
}
