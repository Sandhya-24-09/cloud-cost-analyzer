import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


function CloudCostTable() {
    const [costs, setCosts] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("id");
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const rowsPerPage = 20;

    useEffect(() => {
        setLoading(true);

        api.get("")
            .then(res => {
                setCosts(res.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to load cloud cost data.");
                setLoading(false);
            });
    }, []);

    const filteredCosts = useMemo(() => {
        let data = [...costs];

        if (search.trim() !== "") {
            const keyword = search.toLowerCase();

            data = data.filter(cost =>
                cost.serviceName.toLowerCase().includes(keyword) ||
                cost.cloudProvider.toLowerCase().includes(keyword)
            );
        }

        switch (sortBy) {
            case "cost":
                data.sort((a, b) => b.cost - a.cost);
                break;

            case "date":
                data.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;

            case "provider":
                data.sort((a, b) =>
                    a.cloudProvider.localeCompare(b.cloudProvider)
                );
                break;

            default:
                data.sort((a, b) => a.id - b.id);
        }

        return data;
    }, [costs, search, sortBy]);

   const totalPages = Math.max(
       1,
       Math.ceil(filteredCosts.length / rowsPerPage)
   );

    const paginatedData = filteredCosts.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );
    const highestCost =
        filteredCosts.length > 0
            ? Math.max(...filteredCosts.map(item => item.cost)).toFixed(2)
            : "0.00";

    const totalProviders = new Set(
        filteredCosts.map(item => item.cloudProvider)
    ).size;

    const totalServices = new Set(
        filteredCosts.map(item => item.serviceName)
    ).size;

    const headers = [
        { label: "ID", key: "id" },
        { label: "Provider", key: "cloudProvider" },
        { label: "Service", key: "serviceName" },
        { label: "Cost", key: "cost" },
        { label: "Usage", key: "usage" },
        { label: "Date", key: "date" }
    ];

    const exportPDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("Cloud Cost Analyzer Report", 14, 20);

        doc.setFontSize(11);
        doc.text(
            "Generated on: " + new Date().toLocaleString(),
            14,
            30
        );

        const totalCost = costs
            .reduce((sum, item) => sum + item.cost, 0)
            .toFixed(2);

        doc.text("Total Cloud Cost: $" + totalCost, 14, 40);

        autoTable(doc, {
            startY: 50,
            head: [[
                "ID",
                "Provider",
                "Service",
                "Cost ($)",
                "Usage",
                "Date"
            ]],
            body: costs.map(item => [
                item.id,
                item.cloudProvider,
                item.serviceName,
                item.cost.toFixed(2),
                item.usage,
                item.date
            ])
        });

        doc.save("Cloud-Cost-Report.pdf");
    };

    if (loading) {
        return (
            <div
                style={{
                    background: "white",
                    padding: "40px",
                    marginTop: "30px",
                    borderRadius: "10px",
                    textAlign: "center",
                    fontSize: "20px",
                    fontWeight: "bold"
                }}
            >
                ⏳ Loading Cloud Cost Data...
            </div>
        );
    }

    if (error) {
        return (
            <div
                style={{
                    background: "#ffebee",
                    color: "#c62828",
                    padding: "20px",
                    marginTop: "30px",
                    borderRadius: "10px",
                    textAlign: "center",
                    fontWeight: "bold"
                }}
            >
                {error}
            </div>
        );
    }

    return (
        <div
            style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                marginTop: "30px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
        >
            <h2>Cloud Cost Records</h2>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "20px",
                    margin: "25px 0"
                }}
            >
                <div
                    style={{
                        background: "linear-gradient(135deg,#1976d2,#42a5f5)",
                        color: "white",
                        padding: "22px",
                        borderRadius: "15px",
                        boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
                        transition: "0.3s",
                        cursor: "pointer"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-6px)";
                        e.currentTarget.style.boxShadow = "0 16px 28px rgba(0,0,0,0.25)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
                    }}
                >
                    <h3>Total Records</h3>
                    <h1
                        style={{
                            fontSize: "38px",
                            marginTop: "12px",
                            marginBottom: "0"
                        }}
                    >
                        {costs.length}
                    </h1>
                </div>

                <div
                    style={{
                        background: "#2e7d32",
                        color: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                    }}
                >
                    <h3>Filtered Records</h3>
                    <h1
                        style={{
                            fontSize: "38px",
                            marginTop: "12px",
                            marginBottom: "0"
                        }}
                    >
                        {filteredCosts.length}
                    </h1>
                </div>

                <div
                    style={{
                        background: "#ef6c00",
                        color: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                    }}
                >
                    <h3>Highest Cost</h3>
                    <h1
                        style={{
                            fontSize: "38px",
                            marginTop: "12px",
                            marginBottom: "0"
                        }}
                    >
                        ${highestCost}
                    </h1>
                </div>

                <div
                    style={{
                        background: "#6a1b9a",
                        color: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                    }}
                >
                    <h3>Cloud Providers</h3>
                    <h1
                        style={{
                            fontSize: "38px",
                            marginTop: "12px",
                            marginBottom: "0"
                        }}
                    >
                        {totalProviders}
                    </h1>
                </div>

                <div
                    style={{
                        background: "#00838f",
                        color: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                    }}
                >
                    <h3>Services</h3>
                    <h1
                        style={{
                            fontSize: "38px",
                            marginTop: "12px",
                            marginBottom: "0"
                        }}
                    >
                        {totalServices}
                    </h1>
                </div>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "20px",
                    marginBottom: "20px"
                }}
            >
                <CSVLink
                    data={costs}
                    headers={headers}
                    filename="cloud-cost-report.csv"
                    style={{
                        background: "#2e7d32",
                        color: "white",
                        padding: "10px 18px",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "bold"
                    }}
                >
                    📥 Export CSV
                </CSVLink>

                <button
                    onClick={exportPDF}
                    style={{
                        background: "#d32f2f",
                        color: "white",
                        padding: "10px 18px",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}
                >
                    📄 Export PDF
                </button>
            </div>

            <div
                style={{
                    display: "flex",
                    gap: "15px",
                    marginBottom: "20px",
                    flexWrap: "wrap"
                }}
            >
                <input
                    type="text"
                    placeholder="Search Provider or Service..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    style={{
                        padding: "10px",
                        width: "250px",
                        borderRadius: "8px",
                        border: "1px solid #ccc"
                    }}
                />

                <select
                    value={sortBy}
                    onChange={(e) => {
                        setSortBy(e.target.value);
                        setCurrentPage(1);
                    }}
                    style={{
                        padding: "10px",
                        borderRadius: "8px"
                    }}
                >
                    <option value="id">Sort by ID</option>
                    <option value="provider">Sort by Provider</option>
                    <option value="cost">Sort by Cost</option>
                    <option value="date">Sort by Date</option>
                </select>
            </div>

           <table
               style={{
                   width: "100%",
                   borderCollapse: "collapse",
                   tableLayout: "fixed"
               }}
           >
               <thead>
                   <tr
                       style={{
                           background: "#1976d2",
                           color: "white"
                       }}
                   >
                       <th style={{ width: "8%", padding: "12px", textAlign: "center" }}>
                           ID
                       </th>

                       <th style={{ width: "18%", padding: "12px", textAlign: "center" }}>
                           Provider
                       </th>

                       <th style={{ width: "18%", padding: "12px", textAlign: "center" }}>
                           Service
                       </th>

                       <th style={{ width: "18%", padding: "12px", textAlign: "center" }}>
                           Cost ($)
                       </th>

                       <th style={{ width: "18%", padding: "12px", textAlign: "center" }}>
                           Usage
                       </th>

                       <th style={{ width: "20%", padding: "12px", textAlign: "center" }}>
                           Date
                       </th>
                   </tr>
               </thead>

               <tbody>

                   {paginatedData.length > 0 ? (

                       paginatedData.map((cost, index) => (

                           <tr key={cost.id}>

                               <td
                                   style={{
                                       padding: "10px",
                                       textAlign: "center",
                                       borderBottom: "1px solid #ddd"
                                   }}
                               >
                                   {(currentPage - 1) * rowsPerPage + index + 1}
                               </td>

                               <td
                                   style={{
                                       padding: "10px",
                                       textAlign: "center",
                                       borderBottom: "1px solid #ddd"
                                   }}
                               >
                                   {cost.cloudProvider}
                               </td>

                               <td
                                   style={{
                                       padding: "10px",
                                       textAlign: "center",
                                       borderBottom: "1px solid #ddd"
                                   }}
                               >
                                   {cost.serviceName}
                               </td>

                               <td
                                   style={{
                                       padding: "10px",
                                       textAlign: "center",
                                       borderBottom: "1px solid #ddd"
                                   }}
                               >
                                   ${cost.cost.toFixed(2)}
                               </td>

                               <td
                                   style={{
                                       padding: "10px",
                                       textAlign: "center",
                                       borderBottom: "1px solid #ddd"
                                   }}
                               >
                                   {cost.usage}
                               </td>

                               <td
                                   style={{
                                       padding: "10px",
                                       textAlign: "center",
                                       borderBottom: "1px solid #ddd"
                                   }}
                               >
                                   {cost.date}
                               </td>

                           </tr>

                       ))

                   ) : (

                       <tr>

                           <td
                               colSpan="6"
                               style={{
                                   padding: "30px",
                                   textAlign: "center",
                                   color: "#666",
                                   fontSize: "18px",
                                   fontWeight: "500"
                               }}
                           >
                               🔍 No matching cloud service or provider found.
                           </td>

                       </tr>

                   )}

               </tbody>
           </table>
          <div
              style={{
                  marginTop: "20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
              }}
          >
              <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                      padding: "10px 18px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#1976d2",
                      color: "white",
                      cursor: "pointer"
                  }}
              >
                  ◀ Previous
              </button>

              <span style={{ fontWeight: "600" }}>
                  Page {currentPage} of {totalPages}
              </span>

              <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                      padding: "10px 18px",
                      border: "none",
                      borderRadius: "8px",
                      background: "#1976d2",
                      color: "white",
                      cursor: "pointer"
                  }}
              >
                  Next ▶
              </button>
          </div>
        </div>
    );
}

export default CloudCostTable;
