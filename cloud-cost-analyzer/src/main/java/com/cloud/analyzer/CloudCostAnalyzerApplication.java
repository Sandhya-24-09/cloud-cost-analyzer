package com.cloud.analyzer;

import com.cloud.analyzer.service.CloudCostService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CloudCostAnalyzerApplication {

	public static void main(String[] args) {
		SpringApplication.run(CloudCostAnalyzerApplication.class, args);
	}

	@Bean
	CommandLineRunner runner(CloudCostService service){
		return args -> service.generateDummyData();
	}

}