package com.cloud.analyzer.dto;

import java.util.List;

public class AnomalyResponse {

    private String provider;
    private String service;
    private double currentCost;
    private String severity;
    private int healthScore;
    private List<Double> timeline;
    private String message;

    public AnomalyResponse() {
    }

    public AnomalyResponse(String provider,
                           String service,
                           double currentCost,
                           String severity,
                           int healthScore,
                           List<Double> timeline,
                           String message) {
        this.provider = provider;
        this.service = service;
        this.currentCost = currentCost;
        this.severity = severity;
        this.healthScore = healthScore;
        this.timeline = timeline;
        this.message = message;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public String getService() {
        return service;
    }

    public void setService(String service) {
        this.service = service;
    }

    public double getCurrentCost() {
        return currentCost;
    }

    public void setCurrentCost(double currentCost) {
        this.currentCost = currentCost;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public int getHealthScore() {
        return healthScore;
    }

    public void setHealthScore(int healthScore) {
        this.healthScore = healthScore;
    }

    public List<Double> getTimeline() {
        return timeline;
    }

    public void setTimeline(List<Double> timeline) {
        this.timeline = timeline;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}