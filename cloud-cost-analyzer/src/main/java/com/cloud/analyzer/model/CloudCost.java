package com.cloud.analyzer.model;

import java.util.Random;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class CloudCost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String cloudProvider;

    private String serviceName;

    private double cost;

    private LocalDate date;
    private int usage;

    public CloudCost() {
    }
    public int getUsage() {
        return usage;
    }

    public void setUsage(int usage) {
        this.usage = usage;
    }


    public CloudCost(Long id, String cloudProvider, String serviceName, double cost, LocalDate date) {
        this.id = id;
        this.cloudProvider = cloudProvider;
        this.serviceName = serviceName;
        this.cost = cost;
        this.date = date;
    }

    public Long getId() {
        return id;
    }

    public String getServiceName() {
        return serviceName;
    }

    public String getCloudProvider() {
        return cloudProvider;
    }

    public double getCost() {
        return cost;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setCloudProvider(String cloudProvider) {
        this.cloudProvider = cloudProvider;
    }

    public void setServiceName(String serviceName) {
        this.serviceName = serviceName;
    }

    public void setCost(double cost) {
        this.cost = cost;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

}