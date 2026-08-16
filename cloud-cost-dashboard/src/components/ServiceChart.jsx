import { useEffect, useState } from "react";
import api from "../services/api";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

function ServiceChart() {

    const [data, setData] = useState([]);

    useEffect(() => {

        api.get("/service")
            .then(res => {

                const chartData = Object.entries(res.data).map(
                    ([name, value]) => ({
                        name: name,
                        cost: Number(value)
                    })
                );

                setData(chartData);

            })
            .catch(err => console.error(err));

    }, []);

    return (

        <div
            style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                marginTop: "20px",
                width: "700px",
                height: "420px"
            }}
        >

            <h2>Cost by Service</h2>

            <ResponsiveContainer width="100%" height={320}>

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="cost"
                        fill="#3b82f6"
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ServiceChart;