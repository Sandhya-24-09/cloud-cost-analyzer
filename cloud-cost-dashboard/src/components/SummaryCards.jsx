import { useEffect, useState } from "react";
import api from "../services/api";

function SummaryCards() {

    const [totalCost, setTotalCost] = useState(0);
    const [providerData, setProviderData] = useState({});
    const [prediction, setPrediction] = useState(null);

    useEffect(() => {

        api.get("/total")
            .then(res => setTotalCost(res.data.totalCost));

        api.get("/provider")
            .then(res => setProviderData(res.data));

        api.get("/prediction")
            .then(res => setPrediction(res.data));

    }, []);

    const cardStyle = {
        background: "#ffffff",
        borderRadius: "18px",
        padding: "24px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        textAlign: "center",
        flex: "1",
        minWidth: "220px",
        minHeight: "145px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        transition: "0.3s ease"
    };

    const titleStyle = {
        fontSize: "18px",
        fontWeight: "600",
        color: "#374151",
        marginBottom: "12px"
    };

    const valueStyle = {
        fontSize: "33px",
        fontWeight: "700",
        color: "#111827",
        margin: 0
    };

    const growthStyle = {
        marginTop: "10px",
        color: "#16a34a",
        fontWeight: "600"
    };

    return (

        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: "24px",
                width: "100%",
                marginBottom: "35px"
            }}
        >

            <div style={cardStyle}>
                <div style={titleStyle}>Total Cost</div>
                <div style={valueStyle}>$ {totalCost.toFixed(2)}</div>
            </div>

            <div style={cardStyle}>
                <div style={titleStyle}>AWS</div>
                <div style={valueStyle}>$ {(providerData.AWS || 0).toFixed(2)}</div>
            </div>

            <div style={cardStyle}>
                <div style={titleStyle}>Azure</div>
                <div style={valueStyle}>$ {(providerData.Azure || 0).toFixed(2)}</div>
            </div>

            <div style={cardStyle}>
                <div style={titleStyle}>GCP</div>
                <div style={valueStyle}>$ {(providerData.GCP || 0).toFixed(2)}</div>
            </div>

            <div style={cardStyle}>
                <div style={titleStyle}>Predicted Next Month</div>
                <div style={valueStyle}>
                    $ {prediction ? prediction.predictedNextMonth.toFixed(2) : "0.00"}
                </div>

                <div style={growthStyle}>
                    Growth: {prediction ? prediction.growth.toFixed(1) : 0}%
                </div>
            </div>

        </div>
    );
}

export default SummaryCards;