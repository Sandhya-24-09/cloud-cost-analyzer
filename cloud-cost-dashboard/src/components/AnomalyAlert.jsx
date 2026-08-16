import { useEffect, useState } from "react";
import api from "../services/api";
import "./AnomalyAlert.css";

function AnomalyAlert() {

    const [anomalies, setAnomalies] = useState([]);

    useEffect(() => {
        api.get("/anomalies")
            .then((res) => {
                console.log(res.data);
                setAnomalies(res.data);
            })
            .catch(() => setAnomalies([]));
    }, []);

    if (anomalies.length === 0) {
        return (
            <div className="anomaly-container">
                <h2>🚨 AI Anomaly Detection</h2>

                <div className="no-anomaly">
                    ✅ No abnormal cloud spending detected.
                </div>
            </div>
        );
    }

    return (
        <div className="anomaly-container">

            <h2>🚨 AI Anomaly Detection</h2>

            <div className="anomaly-grid">

                {anomalies.map((item, index) => {

                    const previous = item.timeline[0];
                    const current = item.timeline[2];

                    const trend = Math.round(
                        ((current - previous) / previous) * 100
                    );

                    let trendColor = "#2e7d32";

                    if (trend >= 30) {
                        trendColor = "#e53935";
                    } else if (trend >= 15) {
                        trendColor = "#f59e0b";
                    }

                    return (

                        <div
                            key={index}
                            className={`anomaly-card ${item.severity.toLowerCase()}`}
                        >

                            <div className="card-header">

                                <span>{item.provider}</span>

                                <span className="badge">
                                    {item.severity}
                                </span>

                            </div>

                            <h3>{item.service}</h3>

                            <div className="cost">
                                $ {item.currentCost.toFixed(2)}
                            </div>

                            <div className="health">

                                <div className="health-label">
                                    Cloud Health {item.healthScore}%
                                </div>

                                <div className="progress">

                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${item.healthScore}%`
                                        }}
                                    />

                                </div>

                            </div>

                            <div className="trend-card">

                                <span className="trend-title">
                                    Trend
                                </span>

                                <div
                                    className="trend-icon"
                                    style={{
                                        background: trendColor
                                    }}
                                >
                                    ▲
                                </div>

                                <span
                                    className="trend-value"
                                    style={{
                                        color: trendColor
                                    }}
                                >
                                    +{trend}% Increase
                                </span>

                            </div>

                            <p className="message">
                                {item.message}
                            </p>

                        </div>

                    );

                })}

            </div>

        </div>
    );
}

export default AnomalyAlert;