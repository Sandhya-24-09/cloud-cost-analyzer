import { useEffect, useState } from "react";
import api from "../services/api";

function ForecastCard() {

    const [forecast, setForecast] = useState({
        currentAverage: 0,
        predictedNextMonth: 0
    });

    useEffect(() => {

        api.get("/forecast")
            .then(res => setForecast(res.data))
            .catch(err => console.error(err));

    }, []);

    const growth =
        forecast.currentAverage > 0
            ? (
                  ((forecast.predictedNextMonth - forecast.currentAverage) /
                      forecast.currentAverage) *
                  100
              ).toFixed(1)
            : 0;

    return (

        <div
            style={{
                background: "white",
                marginTop: "25px",
                padding: "25px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
        >

            <h2>📈 AI Cost Forecast</h2>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-around",
                    marginTop: "20px",
                    textAlign: "center",
                    flexWrap: "wrap",
                    gap: "20px"
                }}
            >

                <div>
                    <h3>Current Average</h3>
                    <h1 style={{ color: "#2563eb" }}>
                        $ {forecast.currentAverage.toFixed(2)}
                    </h1>
                </div>

                <div>
                    <h3>Predicted Next Month</h3>
                    <h1 style={{ color: "#16a34a" }}>
                        $ {forecast.predictedNextMonth.toFixed(2)}
                    </h1>
                </div>

                <div>
                    <h3>Expected Growth</h3>
                    <h1
                        style={{
                            color: growth >= 0 ? "#16a34a" : "#dc2626"
                        }}
                    >
                        {growth}%
                    </h1>
                </div>

            </div>

        </div>

    );

}

export default ForecastCard;