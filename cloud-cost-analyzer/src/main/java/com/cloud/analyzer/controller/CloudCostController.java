package com.cloud.analyzer.controller;

import com.cloud.analyzer.dto.AnomalyResponse;
import com.cloud.analyzer.dto.PredictionResponse;
import com.cloud.analyzer.model.CloudCost;
import com.cloud.analyzer.service.CloudCostService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/costs")
@CrossOrigin("*")
public class CloudCostController {

    private final CloudCostService service;

    public CloudCostController(CloudCostService service) {
        this.service = service;
    }

    @GetMapping
    public List<CloudCost> getAllCosts() {
        return service.getAllCosts();
    }

    @GetMapping("/prediction")
    public PredictionResponse getPrediction() {
        return service.getPrediction();
    }

    @GetMapping("/total")
    public Map<String, Double> getTotalCost() {
        return Map.of("totalCost", service.getTotalCost());
    }

    @GetMapping("/service")
    public Map<String, Double> getCostByService() {
        return service.getCostByService();
    }

    @GetMapping("/month")
    public Map<String, Double> getCostByMonth() {
        return service.getMonthlyCost();
    }

    @GetMapping("/provider")
    public Map<String, Double> getCostByProvider() {
        return service.getCostByProvider();
    }

    @GetMapping("/top-expensive")
    public Map<String, Double> getTopExpensiveServices() {
        return service.getTopExpensiveServices();
    }

    @GetMapping("/trend")
    public Map<String, Double> getTrend() {
        return service.getMonthlyTrend();
    }

    @GetMapping("/forecast")
    public Map<String, Double> getForecast() {
        return service.getForecast();
    }

    @GetMapping("/anomalies")
    public List<AnomalyResponse> anomalies() {
        return service.detectAnomalies();
    }

    @GetMapping("/recommendations")
    public List<Map<String, Object>> getRecommendations() {
        return service.getRecommendations();
    }
}