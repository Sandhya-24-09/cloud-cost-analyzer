import { useState } from "react";

import SummaryCards from "./SummaryCards";
import ProviderChart from "./ProviderChart";
import ServiceChart from "./ServiceChart";
import TrendChart from "./TrendChart";
import ForecastCard from "./ForecastCard";
import AnomalyAlert from "./AnomalyAlert";
import CloudCostTable from "./CloudCostTable";
import RecommendationsCard from "./RecommendationsCard";
import DownloadReport from "./DownloadReport";
import DownloadExcel from "./DownloadExcel";

function Dashboard() {

    // ================================
    // DARK MODE STATE
    // ================================

    const [darkMode, setDarkMode] = useState(false);


    // ================================
    // TOGGLE DARK MODE
    // ================================

    const toggleDarkMode = () => {
        setDarkMode((previousMode) => !previousMode);
    };


    return (

        <div
            className={
                darkMode
                    ? "dashboard dark-mode"
                    : "dashboard"
            }
        >

            {/* ==================================================
                TOP BAR
            ================================================== */}

            <div className="dashboard-topbar">

                {/* DASHBOARD TITLE */}

                <h1>
                    ☁️ AI Cloud Cost Analyzer
                </h1>


                {/* ==================================================
                    LIGHT / DARK MODE SWITCH
                ================================================== */}

                <div className="theme-switch">

                    {/* LIGHT MODE ICON */}

                    <span
                        className={
                            !darkMode
                                ? "active-theme"
                                : ""
                        }
                    >
                        ☀️
                    </span>


                    {/* SWITCH */}

                    <label className="switch">

                        <input
                            type="checkbox"
                            checked={darkMode}
                            onChange={toggleDarkMode}
                        />

                        <span className="slider"></span>

                    </label>


                    {/* DARK MODE ICON */}

                    <span
                        className={
                            darkMode
                                ? "active-theme"
                                : ""
                        }
                    >
                        🌙
                    </span>

                </div>

            </div>


            {/* ==================================================
                SUMMARY CARDS
            ================================================== */}

            <div className="summary-container">

                <SummaryCards />

            </div>


            {/* ==================================================
                PROVIDER + SERVICE CHARTS
            ================================================== */}

            <div className="charts-container">

                {/* PROVIDER CHART */}

                <div className="chart-card">

                    <ProviderChart />

                </div>


                {/* SERVICE CHART */}

                <div className="chart-card">

                    <ServiceChart />

                </div>

            </div>


            {/* ==================================================
                YEARLY COST TREND
            ================================================== */}

            <TrendChart />


            {/* ==================================================
                COST FORECAST
            ================================================== */}

            <ForecastCard />


            {/* ==================================================
                ANOMALY DETECTION
            ================================================== */}

            <AnomalyAlert />


            {/* ==================================================
                COST OPTIMIZATION RECOMMENDATIONS
            ================================================== */}

            <RecommendationsCard />


            {/* ==================================================
                DOWNLOAD REPORTS
            ================================================== */}

            <div
                className="download-buttons"
            >

                <DownloadReport />

                <DownloadExcel />

            </div>


            {/* ==================================================
                CLOUD COST TABLE
            ================================================== */}

            <CloudCostTable />

        </div>

    );
}

export default Dashboard;