import { useEffect, useState } from "react";
import api from "../services/api";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    Legend
} from "recharts";

function TrendChart() {

    const [data, setData] = useState([]);

    useEffect(() => {

        api.get("/trend")
            .then(res => {

                const monthMap = {
                    JANUARY: "Jan",
                    FEBRUARY: "Feb",
                    MARCH: "Mar",
                    APRIL: "Apr",
                    MAY: "May",
                    JUNE: "Jun",
                    JULY: "Jul",
                    AUGUST: "Aug",
                    SEPTEMBER: "Sep",
                    OCTOBER: "Oct",
                    NOVEMBER: "Nov",
                    DECEMBER: "Dec"
                };

                const months = [
                    "Jan", "Feb", "Mar", "Apr",
                    "May", "Jun", "Jul", "Aug",
                    "Sep", "Oct", "Nov", "Dec"
                ];

                const formattedData = months.map(month => {

                    const fullMonth = Object.keys(monthMap)
                        .find(key => monthMap[key] === month);

                    return {
                        month: month,
                        cost: res.data[fullMonth] || 0
                    };

                });

                setData(formattedData);

            })
            .catch(err => console.error(err));

    }, []);

    return (

        <div
            style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                marginTop: "20px"
            }}
        >

            <h2 style={{ marginBottom: "20px" }}>
                Cloud Cost Trend-2026
            </h2>

            <ResponsiveContainer width="100%" height={350}>

                <AreaChart data={data}>

                    <defs>

                        <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">

                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />

                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />

                        </linearGradient>

                    </defs>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="month" />

                    <YAxis />

                    <Tooltip
                        formatter={(value) => [
                            `$ ${Number(value).toFixed(2)}`,
                            "Cost"
                        ]}
                    />

                    <Legend />

                    <Area
                        type="monotone"
                        dataKey="cost"
                        stroke="#2563eb"
                        strokeWidth={3}
                        fill="url(#colorCost)"
                        animationDuration={1500}
                        activeDot={{ r: 8 }}
                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );

}

export default TrendChart;