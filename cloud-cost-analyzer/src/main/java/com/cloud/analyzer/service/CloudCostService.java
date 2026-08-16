package com.cloud.analyzer.service;

import com.cloud.analyzer.dto.AnomalyResponse;
import com.cloud.analyzer.dto.PredictionResponse;
import com.cloud.analyzer.model.CloudCost;
import com.cloud.analyzer.repository.CloudCostRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Random;
import java.util.stream.Collectors;

@Service
public class CloudCostService {

    private final CloudCostRepository repository;

    public CloudCostService(CloudCostRepository repository) {
        this.repository = repository;
    }


    // =========================================================
    // GET ALL COSTS
    // =========================================================

    public List<CloudCost> getAllCosts() {
        return repository.findAll();
    }


    // =========================================================
    // PREDICTION
    // =========================================================

    public PredictionResponse getPrediction() {

        List<CloudCost> costs = repository.findAll();

        if (costs.isEmpty()) {
            return new PredictionResponse(
                    0,
                    0,
                    0
            );
        }

        double currentMonth = costs.stream()
                .mapToDouble(CloudCost::getCost)
                .sum();

        double predictedNextMonth = currentMonth * 1.10;

        double growth = 10.0;

        return new PredictionResponse(
                currentMonth,
                predictedNextMonth,
                growth
        );
    }


    // =========================================================
    // GENERATE 50 DUMMY RECORDS
    // =========================================================

    public void generateDummyData() {

        // Don't generate again if data already exists
        if (repository.count() > 0) {
            return;
        }

        Random random = new Random();

        String[] services = {
                "EC2",
                "S3",
                "Lambda",
                "RDS",
                "CloudFront"
        };

        String[] providers = {
                "AWS",
                "Azure",
                "GCP"
        };

        int year = LocalDate.now().getYear();


        /*
         * EXACTLY 50 RECORDS
         *
         * EC2        -> 10
         * S3         -> 10
         * Lambda     -> 10
         * RDS        -> 10
         * CloudFront -> 10
         */

        for (String service : services) {

            for (int i = 0; i < 10; i++) {

                CloudCost cost = new CloudCost();

                cost.setServiceName(service);

                cost.setCloudProvider(
                        providers[random.nextInt(providers.length)]
                );


                // -------------------------------------------------
                // Spread records throughout the year
                // -------------------------------------------------

                int month =
                        ((i * 5) + servicesIndex(service)) % 12 + 1;

                int day = 1 + random.nextInt(28);

                cost.setDate(
                        LocalDate.of(year, month, day)
                );


                // -------------------------------------------------
                // Usage
                // -------------------------------------------------

                int usage =
                        250 + random.nextInt(700);


                // -------------------------------------------------
                // Normal cost ranges
                // -------------------------------------------------

                double baseCost;

                switch (service) {

                    case "EC2":
                        baseCost =
                                260 + random.nextDouble() * 70;
                        break;

                    case "RDS":
                        baseCost =
                                230 + random.nextDouble() * 65;
                        break;

                    case "S3":
                        baseCost =
                                170 + random.nextDouble() * 60;
                        break;

                    case "CloudFront":
                        baseCost =
                                190 + random.nextDouble() * 65;
                        break;

                    case "Lambda":
                        baseCost =
                                130 + random.nextDouble() * 55;
                        break;

                    default:
                        baseCost =
                                200 + random.nextDouble() * 50;
                }


                // -------------------------------------------------
                // Seasonal variation
                // -------------------------------------------------

                double seasonalFactor =
                        1 + (
                                0.10 *
                                        Math.sin(
                                                (month - 1)
                                                        * Math.PI
                                                        / 6
                                        )
                        );

                baseCost *= seasonalFactor;


                // -------------------------------------------------
                // Natural variation
                // -------------------------------------------------

                baseCost +=
                        random.nextDouble() * 30 - 15;


                // =================================================
                // DELIBERATE ANOMALIES
                // =================================================

                /*
                 * EC2
                 * Major compute spike
                 */
                if (service.equals("EC2") && i == 8) {

                    baseCost *= 1.75;

                    usage += 500;
                }


                /*
                 * RDS
                 * Database workload spike
                 */
                else if (service.equals("RDS") && i == 7) {

                    baseCost *= 1.50;

                    usage += 350;
                }


                /*
                 * S3
                 * Storage growth
                 */
                else if (service.equals("S3") && i == 6) {

                    baseCost *= 1.45;

                    usage += 250;
                }


                /*
                 * CloudFront
                 * Traffic / delivery spike
                 */
                else if (service.equals("CloudFront") && i == 5) {

                    baseCost *= 1.40;

                    usage += 450;
                }


                /*
                 * Lambda
                 * Smaller execution anomaly
                 */
                else if (service.equals("Lambda") && i == 4) {

                    baseCost *= 1.30;

                    usage += 300;
                }


                // -------------------------------------------------
                // Smaller deviations
                // -------------------------------------------------

                if (service.equals("EC2") && i == 3) {
                    baseCost *= 1.18;
                }

                if (service.equals("S3") && i == 3) {
                    baseCost *= 1.15;
                }

                if (service.equals("Lambda") && i == 8) {
                    baseCost *= 1.12;
                }


                // -------------------------------------------------
                // Save cost
                // -------------------------------------------------

                cost.setCost(
                        Math.round(baseCost * 100.0) / 100.0
                );

                cost.setUsage(usage);

                repository.save(cost);
            }
        }
    }


    // =========================================================
    // SERVICE INDEX
    // =========================================================

    private int servicesIndex(String service) {

        switch (service) {

            case "EC2":
                return 0;

            case "S3":
                return 2;

            case "Lambda":
                return 4;

            case "RDS":
                return 6;

            case "CloudFront":
                return 8;

            default:
                return 0;
        }
    }


    // =========================================================
    // TOTAL CLOUD COST
    // =========================================================

    public double getTotalCost() {

        return repository.findAll()
                .stream()
                .mapToDouble(CloudCost::getCost)
                .sum();
    }


    // =========================================================
    // COST BY PROVIDER
    // =========================================================

    public Map<String, Double> getCostByProvider() {

        return repository.findAll()
                .stream()
                .collect(
                        Collectors.groupingBy(
                                CloudCost::getCloudProvider,
                                Collectors.summingDouble(
                                        CloudCost::getCost
                                )
                        )
                );
    }


    // =========================================================
    // COST BY SERVICE
    // =========================================================

    public Map<String, Double> getCostByService() {

        return repository.findAll()
                .stream()
                .collect(
                        Collectors.groupingBy(
                                CloudCost::getServiceName,
                                Collectors.summingDouble(
                                        CloudCost::getCost
                                )
                        )
                );
    }


    // =========================================================
    // MONTHLY COST
    // =========================================================

    public Map<String, Double> getMonthlyCost() {

        return repository.findAll()
                .stream()
                .collect(
                        Collectors.groupingBy(
                                cost ->
                                        cost.getDate()
                                                .getMonth()
                                                .toString(),

                                Collectors.summingDouble(
                                        CloudCost::getCost
                                )
                        )
                );
    }


    // =========================================================
    // TOP 5 EXPENSIVE SERVICES
    // =========================================================

    public Map<String, Double> getTopExpensiveServices() {

        return repository.findAll()
                .stream()
                .collect(
                        Collectors.groupingBy(
                                CloudCost::getServiceName,
                                Collectors.summingDouble(
                                        CloudCost::getCost
                                )
                        )
                )
                .entrySet()
                .stream()
                .sorted(
                        (a, b) ->
                                Double.compare(
                                        b.getValue(),
                                        a.getValue()
                                )
                )
                .limit(5)
                .collect(
                        Collectors.toMap(
                                Map.Entry::getKey,
                                Map.Entry::getValue,
                                (a, b) -> a,
                                LinkedHashMap::new
                        )
                );
    }


    // =========================================================
    // MONTHLY TREND
    // =========================================================

    public Map<String, Double> getMonthlyTrend() {

        return repository.findAll()
                .stream()
                .collect(
                        Collectors.groupingBy(
                                cost ->
                                        cost.getDate()
                                                .getMonth()
                                                .toString(),

                                Collectors.summingDouble(
                                        CloudCost::getCost
                                )
                        )
                );
    }


    // =========================================================
    // FORECAST
    // =========================================================

    public Map<String, Double> getForecast() {

        List<CloudCost> costs =
                repository.findAll();

        Map<String, Double> result =
                new HashMap<>();

        if (costs.isEmpty()) {

            result.put("currentAverage", 0.0);
            result.put("predictedNextMonth", 0.0);

            return result;
        }

        double total =
                costs.stream()
                        .mapToDouble(
                                CloudCost::getCost
                        )
                        .sum();

        double average =
                total / costs.size();

        double predicted =
                average * 1.15;

        result.put(
                "currentAverage",
                average
        );

        result.put(
                "predictedNextMonth",
                predicted
        );

        return result;
    }


    // =========================================================
    // TREND DATA
    // =========================================================

    public List<Map<String, Object>> getTrend() {

        return repository.findAll()
                .stream()

                .collect(
                        Collectors.groupingBy(
                                CloudCost::getDate,
                                Collectors.summingDouble(
                                        CloudCost::getCost
                                )
                        )
                )

                .entrySet()
                .stream()

                .sorted(
                        Map.Entry.comparingByKey()
                )

                .map(entry -> {

                    Map<String, Object> map =
                            new HashMap<>();

                    map.put(
                            "date",
                            entry.getKey()
                    );

                    map.put(
                            "cost",
                            entry.getValue()
                    );

                    return map;
                })

                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // AI COST OPTIMIZATION RECOMMENDATIONS
    // =========================================================

    public List<Map<String, Object>> getRecommendations() {

        List<CloudCost> costs =
                repository.findAll();

        List<Map<String, Object>> recommendations =
                new ArrayList<>();

        if (costs.isEmpty()) {
            return recommendations;
        }


        // Group by service

        Map<String, List<CloudCost>> serviceGroups =
                costs.stream()
                        .collect(
                                Collectors.groupingBy(
                                        CloudCost::getServiceName
                                )
                        );


        for (
                Map.Entry<String, List<CloudCost>> entry
                : serviceGroups.entrySet()
        ) {

            String service =
                    entry.getKey();

            List<CloudCost> serviceCosts =
                    entry.getValue();


            // Average cost

            double serviceAverage =
                    serviceCosts.stream()
                            .mapToDouble(
                                    CloudCost::getCost
                            )
                            .average()
                            .orElse(0);


            // Highest cost record

            CloudCost highestCostRecord =
                    serviceCosts.stream()
                            .max(
                                    Comparator.comparingDouble(
                                            (CloudCost c) ->
                                                    c.getCost()
                                    )
                            )
                            .orElse(null);


            // Highest usage record

            CloudCost highestUsageRecord =
                    serviceCosts.stream()
                            .max(
                                    Comparator.comparingInt(
                                            (CloudCost c) ->
                                                    c.getUsage()
                                    )
                            )
                            .orElse(null);


            if (highestCostRecord == null) {
                continue;
            }


            // Percentage increase

            double costIncrease =
                    serviceAverage == 0
                            ? 0
                            : (
                            (
                                    highestCostRecord.getCost()
                                            - serviceAverage
                            )
                                    / serviceAverage
                    ) * 100;


            String severity;
            String message;
            String action;


            // =================================================
            // HIGH
            // =================================================

            if (costIncrease >= 50) {

                severity = "HIGH";

                message = String.format(
                        "%s recorded its highest cost of $%.2f on %s through %s. " +
                                "This is %.0f%% above the normal %s record cost of $%.2f.",
                        service,
                        highestCostRecord.getCost(),
                        highestCostRecord.getDate(),
                        highestCostRecord.getCloudProvider(),
                        costIncrease,
                        service,
                        serviceAverage
                );

                action = String.format(
                        "Investigate the %s resource responsible for this charge " +
                                "and check what caused the unusually high spending on %s.",
                        service,
                        highestCostRecord.getDate()
                );
            }


            // =================================================
            // MEDIUM
            // =================================================

            else if (costIncrease >= 25) {

                severity = "MEDIUM";

                message = String.format(
                        "%s reached $%.2f on %s, which is %.0f%% above its " +
                                "average record cost of $%.2f. The increase is noticeable " +
                                "but does not indicate a critical spike.",
                        service,
                        highestCostRecord.getCost(),
                        highestCostRecord.getDate(),
                        costIncrease,
                        serviceAverage
                );

                action = String.format(
                        "Review the usage and resource activity for %s on %s. " +
                                "If this pattern repeats, investigate ways to reduce the workload.",
                        service,
                        highestCostRecord.getDate()
                );
            }


            // =================================================
            // LOW
            // =================================================

            else {

                severity = "LOW";

                message = String.format(
                        "%s recorded $%.2f on %s. This is only %.0f%% above " +
                                "its average cost of $%.2f, so the spending does not " +
                                "currently indicate a major issue.",
                        service,
                        highestCostRecord.getCost(),
                        highestCostRecord.getDate(),
                        costIncrease,
                        serviceAverage
                );

                action = String.format(
                        "No immediate action is required. Continue monitoring %s " +
                                "and investigate if its cost begins increasing consistently.",
                        service
                );
            }


            // =================================================
            // Usage information
            // =================================================

            if (
                    highestUsageRecord != null
                            &&
                            !Objects.equals(
                                    highestUsageRecord.getId(),
                                    highestCostRecord.getId()
                            )
            ) {

                message += String.format(
                        " The highest recorded usage for %s was %d units on %s.",
                        service,
                        highestUsageRecord.getUsage(),
                        highestUsageRecord.getDate()
                );
            }


            // =================================================
            // Create recommendation
            // =================================================

            Map<String, Object> recommendation =
                    new HashMap<>();

            recommendation.put(
                    "service",
                    service
            );

            recommendation.put(
                    "message",
                    message
            );

            recommendation.put(
                    "action",
                    action
            );

            recommendation.put(
                    "severity",
                    severity
            );

            recommendation.put(
                    "cost",
                    highestCostRecord.getCost()
            );

            recommendation.put(
                    "usage",
                    highestCostRecord.getUsage()
            );

            recommendation.put(
                    "date",
                    highestCostRecord.getDate()
            );

            recommendation.put(
                    "provider",
                    highestCostRecord.getCloudProvider()
            );

            recommendations.add(
                    recommendation
            );
        }


        // =====================================================
        // HIGH → MEDIUM → LOW
        // =====================================================

        Map<String, Integer> priorityOrder =
                Map.of(
                        "HIGH", 1,
                        "MEDIUM", 2,
                        "LOW", 3
                );


        recommendations.sort(
                Comparator.comparingInt(
                        (Map<String, Object> r) ->
                                priorityOrder.get(
                                        (String) r.get("severity")
                                )
                )
        );


        return recommendations;
    }


    // =========================================================
    // ANOMALY DETECTION
    // =========================================================

    public List<AnomalyResponse> detectAnomalies() {

        List<CloudCost> costs =
                repository.findAll();

        if (costs.isEmpty()) {
            return new ArrayList<>();
        }


        // -----------------------------------------------------
        // Group records by SERVICE
        // -----------------------------------------------------

        Map<String, List<CloudCost>> serviceGroups =
                costs.stream()
                        .collect(
                                Collectors.groupingBy(
                                        CloudCost::getServiceName
                                )
                        );


        List<AnomalyResponse> anomalies =
                new ArrayList<>();


        // =====================================================
        // Analyze every service separately
        // =====================================================

        for (
                Map.Entry<String, List<CloudCost>> entry
                : serviceGroups.entrySet()
        ) {

            String service =
                    entry.getKey();

            List<CloudCost> serviceCosts =
                    entry.getValue();


            if (serviceCosts.size() < 3) {
                continue;
            }


            // -------------------------------------------------
            // Service average
            // -------------------------------------------------

            double averageCost =
                    serviceCosts.stream()
                            .mapToDouble(
                                    CloudCost::getCost
                            )
                            .average()
                            .orElse(0);


            // -------------------------------------------------
            // Standard deviation
            // -------------------------------------------------

            double variance =
                    serviceCosts.stream()
                            .mapToDouble(
                                    cost ->
                                            Math.pow(
                                                    cost.getCost()
                                                            - averageCost,
                                                    2
                                            )
                            )
                            .average()
                            .orElse(0);


            double standardDeviation =
                    Math.sqrt(variance);


            // -------------------------------------------------
            // Find anomalies
            // -------------------------------------------------

            List<CloudCost> serviceAnomalies =
                    serviceCosts.stream()

                            .filter(
                                    cost -> {

                                        double percentageIncrease =
                                                averageCost == 0
                                                        ? 0
                                                        : (
                                                        (
                                                                cost.getCost()
                                                                        - averageCost
                                                        )
                                                                / averageCost
                                                ) * 100;


                                        double zScore =
                                                standardDeviation == 0
                                                        ? 0
                                                        : (
                                                        cost.getCost()
                                                                - averageCost
                                                )
                                                        / standardDeviation;


                                        /*
                                         * Anomaly requirements:
                                         *
                                         * At least 20% above
                                         * service average
                                         *
                                         * AND
                                         *
                                         * at least 1 standard
                                         * deviation above normal
                                         */

                                        return percentageIncrease >= 20
                                                && zScore >= 1.0;
                                    }
                            )

                            .sorted(
                                    Comparator.comparingDouble(
                                            (CloudCost cost) -> {

                                                if (averageCost == 0) {
                                                    return 0;
                                                }

                                                return (
                                                        cost.getCost()
                                                                - averageCost
                                                )
                                                        / averageCost;
                                            }
                                    ).reversed()
                            )

                            // Maximum 4 from each service
                            .limit(4)

                            .toList();


            // =================================================
            // Build anomaly responses
            // =================================================

            for (CloudCost cost : serviceAnomalies) {

                double percentageIncrease =
                        averageCost == 0
                                ? 0
                                : (
                                (
                                        cost.getCost()
                                                - averageCost
                                )
                                        / averageCost
                        ) * 100;


                // -------------------------------------------------
                // Severity
                // -------------------------------------------------

                String severity;

                if (percentageIncrease >= 50) {

                    severity = "HIGH";

                } else if (percentageIncrease >= 30) {

                    severity = "MEDIUM";

                } else {

                    severity = "LOW";
                }


                // -------------------------------------------------
                // Health score
                // -------------------------------------------------

                int healthScore;

                if (percentageIncrease >= 50) {

                    healthScore = 40;

                } else if (percentageIncrease >= 30) {

                    healthScore = 60;

                } else {

                    healthScore = 75;
                }


                // -------------------------------------------------
                // Timeline
                // -------------------------------------------------

                List<Double> timeline =
                        serviceCosts.stream()
                                .sorted(
                                        Comparator.comparing(
                                                CloudCost::getDate
                                        )
                                )
                                .map(
                                        CloudCost::getCost
                                )
                                .toList();


                // -------------------------------------------------
                // Specific insight
                // -------------------------------------------------

                String message;


                if (percentageIncrease >= 50) {

                    message = String.format(
                            "%s recorded $%.2f on %s, which is %.0f%% above its normal service cost of $%.2f. This is a significant spending spike that should be investigated.",
                            service,
                            cost.getCost(),
                            cost.getDate(),
                            percentageIncrease,
                            averageCost
                    );

                } else if (percentageIncrease >= 30) {

                    message = String.format(
                            "%s recorded $%.2f on %s, %.0f%% above its usual cost of $%.2f. The increase is noticeably higher than this service's normal spending pattern.",
                            service,
                            cost.getCost(),
                            cost.getDate(),
                            percentageIncrease,
                            averageCost
                    );

                } else {

                    message = String.format(
                            "%s recorded $%.2f on %s, which is %.0f%% above its normal cost of $%.2f. This is a smaller deviation but is still worth monitoring.",
                            service,
                            cost.getCost(),
                            cost.getDate(),
                            percentageIncrease,
                            averageCost
                    );
                }


                // -------------------------------------------------
                // Create response
                // -------------------------------------------------

                AnomalyResponse response =
                        new AnomalyResponse(
                                cost.getCloudProvider(),
                                service,
                                cost.getCost(),
                                severity,
                                healthScore,
                                timeline,
                                message
                        );


                anomalies.add(response);
            }
        }


        // =====================================================
        // Sort:
        //
        // HIGH
        // MEDIUM
        // LOW
        //
        // Within same severity:
        // Highest cost first
        // =====================================================

        Map<String, Integer> severityOrder =
                Map.of(
                        "HIGH", 1,
                        "MEDIUM", 2,
                        "LOW", 3
                );


        anomalies.sort(
                Comparator
                        .comparingInt(
                                (AnomalyResponse anomaly) ->
                                        severityOrder.get(
                                                anomaly.getSeverity()
                                        )
                        )

                        .thenComparing(
                                AnomalyResponse::getCurrentCost,
                                Comparator.reverseOrder()
                        )
        );


        // =====================================================
        // Maximum 20 anomalies
        // =====================================================

        return anomalies.stream()
                .limit(20)
                .toList();
    }


    // =========================================================
    // SERVICE-SPECIFIC ANALYSIS
    // =========================================================

    private String getAnalysis(
            String service,
            double deviation
    ) {

        switch (service) {

            case "EC2":

                return String.format(
                        "EC2 compute spending has increased by %.1f%% compared to its normal baseline. "
                                + "This suggests abnormal compute resource consumption, possibly due to idle virtual machines, "
                                + "unexpected traffic spikes, or Auto Scaling events. If left unresolved, monthly cloud costs may continue to rise.",
                        deviation
                );


            case "S3":

                return String.format(
                        "Storage costs are %.1f%% higher than expected. "
                                + "This may indicate excessive object storage growth, missing lifecycle policies, "
                                + "or unnecessary backup retention.",
                        deviation
                );


            case "RDS":

                return String.format(
                        "Database costs exceed the expected baseline by %.1f%%. "
                                + "This could indicate over-provisioned database instances, increased query workload, "
                                + "or unused replicas consuming resources.",
                        deviation
                );


            case "Lambda":

                return String.format(
                        "Lambda execution costs are %.1f%% above normal usage. "
                                + "Higher invocation frequency or longer execution duration may be contributing to this anomaly.",
                        deviation
                );


            case "CloudFront":

                return String.format(
                        "CloudFront delivery costs have increased by %.1f%%. "
                                + "This may be caused by increased outbound traffic, cache misses, or larger media delivery.",
                        deviation
                );


            default:

                return "Unexpected cloud spending behaviour detected.";
        }
    }


    // =========================================================
    // POSSIBLE CAUSES
    // =========================================================

    private List<String> getPossibleCauses(
            String service
    ) {

        switch (service) {

            case "EC2":

                return List.of(
                        "Idle EC2 instances were not terminated after development or testing.",
                        "Auto Scaling launched additional compute instances.",
                        "Larger instance types are running than required.",
                        "Unexpected increase in application traffic."
                );


            case "S3":

                return List.of(
                        "Large backup files are accumulating.",
                        "Lifecycle rules are not configured.",
                        "Duplicate objects are consuming storage.",
                        "Storage usage has grown rapidly."
                );


            case "RDS":

                return List.of(
                        "Database instance is over-provisioned.",
                        "Unused read replicas are still active.",
                        "Heavy database workload increased compute usage.",
                        "Long-running queries increased resource consumption."
                );


            case "Lambda":

                return List.of(
                        "Functions are executing longer than expected.",
                        "Invocation frequency has increased.",
                        "Retry loops may be generating additional executions.",
                        "Application logic requires optimization."
                );


            case "CloudFront":

                return List.of(
                        "Outbound traffic increased significantly.",
                        "Cache hit ratio may have decreased.",
                        "Large media files are being delivered.",
                        "Unexpected traffic may have increased data transfer."
                );


            default:

                return List.of(
                        "Higher than expected cloud resource utilization.",
                        "Unexpected workload growth."
                );
        }
    }


    // =========================================================
    // SERVICE RECOMMENDATIONS
    // =========================================================

    private List<String> getServiceRecommendations(
            String service
    ) {

        switch (service) {

            case "EC2":

                return List.of(
                        "Review EC2 utilization metrics.",
                        "Stop idle virtual machines.",
                        "Resize over-provisioned instances.",
                        "Purchase Reserved Instances for long-running workloads."
                );


            case "S3":

                return List.of(
                        "Enable lifecycle management.",
                        "Archive old objects to Glacier.",
                        "Delete duplicate files.",
                        "Compress large datasets."
                );


            case "RDS":

                return List.of(
                        "Review CPU and memory utilization.",
                        "Resize the database instance.",
                        "Remove unused replicas.",
                        "Enable Reserved Database Instances."
                );


            case "Lambda":

                return List.of(
                        "Reduce execution duration.",
                        "Optimize application logic.",
                        "Limit unnecessary invocations.",
                        "Monitor CloudWatch metrics."
                );


            case "CloudFront":

                return List.of(
                        "Review CloudFront cache hit ratio.",
                        "Optimize large media files.",
                        "Investigate unexpected traffic sources.",
                        "Increase caching where appropriate."
                );


            default:

                return List.of(
                        "Review cloud usage regularly.",
                        "Enable cost monitoring."
                );
        }
    }
}