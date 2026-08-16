package com.cloud.analyzer.repository;


import com.cloud.analyzer.model.CloudCost;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CloudCostRepository extends JpaRepository<CloudCost, Long> {
}