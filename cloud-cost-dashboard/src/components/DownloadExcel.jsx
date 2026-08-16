import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import api from "../services/api";

function DownloadExcel() {

    const downloadExcel = async () => {

        try {

           const res = await api.get("");

           console.log(res.data);

            const data = res.data.map(item => ({
                Provider: item.cloudProvider,
                Service: item.serviceName,
                Cost: item.cost,
                Usage: item.usage,
                Date: item.date
            }));

            const worksheet = XLSX.utils.json_to_sheet(data);

            const workbook = XLSX.utils.book_new();

            XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                "Cloud Costs"
            );

            const excelBuffer = XLSX.write(workbook, {
                bookType: "xlsx",
                type: "array"
            });

            const file = new Blob(
                [excelBuffer],
                {
                    type:
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
            );

            saveAs(file, "Cloud_Cost_Report.xlsx");

        } catch (err) {

            console.error(err);
            alert("Failed to download Excel report.");

        }

    };

    return (

        <button
            onClick={downloadExcel}
            style={{
                padding: "12px 22px",
                background: "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px",
                marginLeft: "10px"
            }}
        >
            📊 Download Excel
        </button>

    );

}

export default DownloadExcel;