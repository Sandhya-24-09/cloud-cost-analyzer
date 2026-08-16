import { useEffect, useState } from "react";
import api from "../services/api";

function RecommendationsCard() {
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        api.get("/recommendations")
            .then((res) => {
                setRecommendations(res.data);
            })
            .catch((err) => {
                console.error("Error fetching recommendations:", err);
            });
    }, []);

    return (
        <div
            style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                marginTop: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
        >
            <h2>💡 AI Cost Optimization Suggestions</h2>

            {recommendations.length === 0 ? (
                <p>No recommendations available.</p>
            ) : (
                <div>
                    {recommendations.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "10px",
                                padding: "15px",
                                marginBottom: "15px",
                                background: "#f8f9fa"
                            }}
                        >
                            <h3
                                style={{
                                    margin: "0 0 10px 0",
                                    color: "#1976d2"
                                }}
                            >
                                {item.service}
                            </h3>

                            <p
                                style={{
                                    margin: "0 0 10px 0",
                                    color: "#333"
                                }}
                            >
                                {item.message}
                            </p>

                            <span
                                style={{
                                    padding: "4px 10px",
                                    borderRadius: "20px",
                                    backgroundColor:
                                        item.severity === "HIGH"
                                            ? "#ffebee"
                                            : "#fff3cd",
                                    color:
                                        item.severity === "HIGH"
                                            ? "#d32f2f"
                                            : "#856404",
                                    fontWeight: "bold"
                                }}
                            >
                                Severity: {item.severity}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default RecommendationsCard;