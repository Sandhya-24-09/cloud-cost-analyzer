import { useEffect, useState } from "react";
import api from "../services/api";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function ProviderChart() {

    const [data, setData] = useState([]);

    useEffect(() => {

        api.get("/provider")
            .then(res => {

                const chartData = Object.entries(res.data).map(
                    ([name, value]) => ({
                        name,
                        value
                    })
                );

                setData(chartData);

            })
            .catch(err => console.error(err));

    }, []);

    const COLORS = [
        "#0088FE",
        "#00C49F",
        "#FFBB28"
    ];

    return (

        <div
            style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                marginTop: "20px",
                width: "500px",
                height: "420px"
            }}
        >

            <h2 style={{ textAlign: "center" }}>
                Cost by Provider
            </h2>

            <ResponsiveContainer width="100%" height="90%">

                <PieChart>

                   <Pie
                       data={data}
                       dataKey="value"
                       nameKey="name"
                       cx="50%"
                       cy="45%"
                       innerRadius={70}
                       outerRadius={120}
                       paddingAngle={4}
                       label={({ name, percent }) =>
                           `${name} ${(percent * 100).toFixed(1)}%`
                       }
                   >
                       {data.map((entry, index) => (
                           <Cell
                               key={index}
                               fill={COLORS[index % COLORS.length]}
                           />
                       ))}
                   </Pie>

                    <Tooltip
                        formatter={(value) => [
                            `$ ${Number(value).toFixed(2)}`,
                            "Cost"
                        ]}
                    />
                    <Legend />

                </PieChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ProviderChart;