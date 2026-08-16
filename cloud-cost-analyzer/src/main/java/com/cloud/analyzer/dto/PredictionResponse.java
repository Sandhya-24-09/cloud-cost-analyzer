package com.cloud.analyzer.dto;

public class PredictionResponse {

    private double currentMonth;
    private double predictedNextMonth;
    private double growth;

    public PredictionResponse() {
    }

    public PredictionResponse(double currentMonth,
                              double predictedNextMonth,
                              double growth) {
        this.currentMonth = currentMonth;
        this.predictedNextMonth = predictedNextMonth;
        this.growth = growth;
    }

    public double getCurrentMonth() {
        return currentMonth;
    }

    public void setCurrentMonth(double currentMonth) {
        this.currentMonth = currentMonth;
    }

    public double getPredictedNextMonth() {
        return predictedNextMonth;
    }

    public void setPredictedNextMonth(double predictedNextMonth) {
        this.predictedNextMonth = predictedNextMonth;
    }

    public double getGrowth() {
        return growth;
    }

    public void setGrowth(double growth) {
        this.growth = growth;
    }
}