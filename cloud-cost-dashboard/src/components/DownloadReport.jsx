import { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import api from "../services/api";

function DownloadReport() {

    const [loading, setLoading] = useState(false);

    const generatePDF = async () => {

        try {

            setLoading(true);

            const totalRes = await api.get("/total");
            const providerRes = await api.get("/provider");
            const forecastRes = await api.get("/forecast");

            const totalCost = totalRes.data.totalCost;

            const providerData = providerRes.data;

            const forecast = forecastRes.data;

            const doc = new jsPDF();

            doc.setFontSize(20);
            doc.text("AI Cloud Cost Analyzer Report", 20, 20);

            doc.setFontSize(11);
            doc.text(
                `Generated: ${new Date().toLocaleString()}`,
                20,
                30
            );

            doc.setFontSize(14);
            doc.text(
                `Total Cloud Cost: $${totalCost.toFixed(2)}`,
                20,
                45
            );

            autoTable(doc, {
                startY: 55,
                head: [["Cloud Provider", "Cost ($)"]],
                body: Object.entries(providerData).map(([provider, cost]) => [
                    provider,
                    Number(cost).toFixed(2)
                ])
            });

            let y = doc.lastAutoTable.finalY + 15;

            doc.setFontSize(13);
            doc.text("Forecast", 20, y);

            y += 10;

            doc.setFontSize(11);
            doc.text(
                `Current Average: $${Number(forecast.currentAverage).toFixed(2)}`,
                20,
                y
            );

            y += 10;

            doc.text(
                `Predicted Next Month: $${Number(forecast.predictedNextMonth).toFixed(2)}`,
                20,
                y
            );

            doc.save("Cloud_Cost_Report.pdf");

        } catch (err) {

            console.error(err);

            if (err.response) {
                console.log(err.response.data);
            }

            alert("Failed to generate report.");

        } finally {

            setLoading(false);

        }

    };

    return (
        <button
            onClick={generatePDF}
            disabled={loading}
            style={{
                padding: "12px 24px",
                background: "#1976d2",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
                marginTop: "20px"
            }}
        >
            {loading ? "Generating..." : "📄 Download PDF Report"}
        </button>
    );

}

export default DownloadReport;