package com.cloud.analyzer.controller;

import com.cloud.analyzer.service.CloudCostService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin
public class AnalyticsController {

    private final CloudCostService service;

    public AnalyticsController(CloudCostService service) {
        this.service = service;
    }

    @GetMapping("/provider")
    public Map<String, Double> providerAnalytics() {
        return service.getCostByProvider();
    }

    @GetMapping("/service")
    public Map<String, Double> serviceAnalytics() {
        return service.getCostByService();
    }

    @GetMapping("/monthly")
    public Map<String, Double> monthlyAnalytics() {
        return service.getMonthlyCost();
    }

    @GetMapping("/top-expensive")
    public Map<String, Double> topExpensiveServices() {
        return service.getTopExpensiveServices();
    }
}