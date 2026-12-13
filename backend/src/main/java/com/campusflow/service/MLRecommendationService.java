package com.campusflow.service;

import com.campusflow.dto.MLRecommendationDto;
import com.campusflow.entity.FoodItem;
import com.campusflow.entity.TokenOrder;
import com.campusflow.entity.User;
import com.campusflow.repository.FoodItemRepository;
import com.campusflow.repository.TokenOrderRepository;
import com.campusflow.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.Duration;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MLRecommendationService {

    private static final Logger log = LoggerFactory.getLogger(MLRecommendationService.class);

    private final RestTemplate restTemplate;
    private final UserRepository userRepository;
    private final FoodItemRepository foodItemRepository;
    private final TokenOrderRepository tokenOrderRepository;

    @Value("${campusflow.ml.url:http://localhost:8000}")
    private String mlServiceUrl;

    public MLRecommendationService(RestTemplateBuilder restTemplateBuilder,
                                   UserRepository userRepository,
                                   FoodItemRepository foodItemRepository,
                                   TokenOrderRepository tokenOrderRepository) {
        this.restTemplate = restTemplateBuilder
                .setConnectTimeout(Duration.ofMillis(1500))
                .setReadTimeout(Duration.ofMillis(1500))
                .build();
        this.userRepository = userRepository;
        this.foodItemRepository = foodItemRepository;
        this.tokenOrderRepository = tokenOrderRepository;
    }

    public MLRecommendationDto getPersonalizedRecommendations(Long studentId, Long collegeId) {
        Map<String, Integer> preferences = inferStudentPreferences(studentId);

        try {
            String endpoint = mlServiceUrl + "/recommend";
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Integer>> request = new HttpEntity<>(preferences, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(endpoint, request, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List<Map<String, Object>> recs = (List<Map<String, Object>>) response.getBody().get("recommendations");
                if (recs != null && !recs.isEmpty()) {
                    List<MLRecommendationDto.RecommendationItem> items = new ArrayList<>();
                    Set<String> addedNames = new HashSet<>();
                    List<FoodItem> availableFoods = foodItemRepository.findAll();

                    for (Map<String, Object> rec : recs) {
                        if (items.size() >= 3) break;

                        String foodName = (String) rec.get("food");
                        Double similarity = ((Number) rec.get("similarity")).doubleValue();

                        // Match against college foods if possible
                        Optional<FoodItem> matchedFood = availableFoods.stream()
                                .filter(f -> f.getCanteen().getCollege().getId().equals(collegeId))
                                .filter(f -> f.getName().equalsIgnoreCase(foodName) ||
                                             f.getName().toLowerCase().contains(foodName.toLowerCase()) || 
                                             foodName.toLowerCase().contains(f.getName().toLowerCase()))
                                .findFirst();

                        if (matchedFood.isPresent()) {
                            FoodItem f = matchedFood.get();
                            if (!addedNames.contains(f.getName().toLowerCase())) {
                                addedNames.add(f.getName().toLowerCase());
                                items.add(new MLRecommendationDto.RecommendationItem(
                                        f.getName(), similarity, f.getCategory().name(), f.getPrice().doubleValue(), f.getDescription()));
                            }
                        } else {
                            if (!addedNames.contains(foodName.toLowerCase())) {
                                addedNames.add(foodName.toLowerCase());
                                items.add(new MLRecommendationDto.RecommendationItem(
                                        foodName, similarity, "FOOD", 75.0, "Personalized ML selection based on your profile & order taste"));
                            }
                        }
                    }

                    // Ensure EXACTLY 3 items by padding from college menu if necessary
                    if (items.size() < 3) {
                        List<FoodItem> collegeFoods = availableFoods.stream()
                                .filter(f -> f.getCanteen().getCollege().getId().equals(collegeId) && f.getIsAvailable() == 1)
                                .collect(Collectors.toList());

                        for (FoodItem f : collegeFoods) {
                            if (items.size() >= 3) break;
                            if (!addedNames.contains(f.getName().toLowerCase())) {
                                addedNames.add(f.getName().toLowerCase());
                                items.add(new MLRecommendationDto.RecommendationItem(
                                        f.getName(), 0.88, f.getCategory().name(), f.getPrice().doubleValue(), f.getDescription()));
                            }
                        }
                    }

                    return new MLRecommendationDto(
                            "SUCCESS",
                            "AI Cosine Similarity Recommendation based on your profile interests & order history",
                            items.subList(0, Math.min(3, items.size()))
                    );
                }
            }
        } catch (Exception e) {
            log.warn("ML Service at {} unreachable or returned error: {}. Falling back to statistical favorites.", 
                    mlServiceUrl, e.getMessage());
        }

        // Fallback: Recommend top available foods from student's college (strictly 3)
        return getFallbackRecommendations(collegeId);
    }

    private Map<String, Integer> inferStudentPreferences(Long studentId) {
        // 1. Fetch user's explicit food preferences from profile
        int expVeg = 1;
        int expSpicy = 1;
        int expSouth = 1;
        int expHealthy = 1;
        int expBudget = 1;

        Optional<User> userOpt = userRepository.findById(studentId);
        if (userOpt.isPresent()) {
            User u = userOpt.get();
            expVeg = u.getPrefVegetarian() != null ? u.getPrefVegetarian() : 1;
            expSpicy = u.getPrefSpicy() != null ? u.getPrefSpicy() : 1;
            expSouth = u.getPrefSouthIndian() != null ? u.getPrefSouthIndian() : 1;
            expHealthy = u.getPrefHealthy() != null ? u.getPrefHealthy() : 1;
            expBudget = u.getPrefBudget() != null ? u.getPrefBudget() : 1;
        }

        // 2. Fetch past order history
        List<TokenOrder> pastOrders = tokenOrderRepository.findByStudentIdOrderByCreatedAtDesc(studentId);

        int finalVeg;
        int finalSpicy;
        int finalSouthIndian;
        int finalHealthy;
        int finalBudget;

        if (!pastOrders.isEmpty()) {
            double total = pastOrders.size();
            double vegCount = 0;
            double spicyCount = 0;
            double southIndianCount = 0;
            double healthyCount = 0;
            double budgetCount = 0;

            for (TokenOrder order : pastOrders) {
                String food = order.getFoodItem().getName().toLowerCase();
                
                // Veg vs Non-Veg
                if (!food.contains("chicken") && !food.contains("egg") && !food.contains("meat")) {
                    vegCount++;
                }
                
                // Spicy
                if (food.contains("masala") || food.contains("chicken") || food.contains("biryani") || food.contains("fried rice") || food.contains("spicy")) {
                    spicyCount++;
                }
                
                // South Indian
                if (food.contains("dosa") || food.contains("idli") || food.contains("sambar") || food.contains("curd") || food.contains("pongal") || food.contains("meals") || food.contains("thali")) {
                    southIndianCount++;
                }
                
                // Healthy
                if (!food.contains("burger") && !food.contains("pizza") && !food.contains("chicken") && !food.contains("fried")) {
                    healthyCount++;
                }
                
                // Budget (e.g. <= 80 Rs is budget)
                if (order.getFoodItem().getPrice().doubleValue() <= 80.0) {
                    budgetCount++;
                }
            }

            // Hybrid score: 60% explicit preference + 40% historical order pattern
            double vegScore = (expVeg * 0.6) + ((vegCount / total) * 0.4);
            double spicyScore = (expSpicy * 0.6) + ((spicyCount / total) * 0.4);
            double southScore = (expSouth * 0.6) + ((southIndianCount / total) * 0.4);
            double healthyScore = (expHealthy * 0.6) + ((healthyCount / total) * 0.4);
            double budgetScore = (expBudget * 0.6) + ((budgetCount / total) * 0.4);

            finalVeg = vegScore >= 0.5 ? 1 : 0;
            finalSpicy = spicyScore >= 0.5 ? 1 : 0;
            finalSouthIndian = southScore >= 0.45 ? 1 : 0;
            finalHealthy = healthyScore >= 0.5 ? 1 : 0;
            finalBudget = budgetScore >= 0.5 ? 1 : 0;
        } else {
            // No past orders: purely driven by user's chosen food interests in profile
            finalVeg = expVeg;
            finalSpicy = expSpicy;
            finalSouthIndian = expSouth;
            finalHealthy = expHealthy;
            finalBudget = expBudget;
        }

        Map<String, Integer> prefs = new HashMap<>();
        prefs.put("vegetarian", finalVeg);
        prefs.put("spicy", finalSpicy);
        prefs.put("south_indian", finalSouthIndian);
        prefs.put("healthy", finalHealthy);
        prefs.put("budget", finalBudget);
        return prefs;
    }

    private MLRecommendationDto getFallbackRecommendations(Long collegeId) {
        List<FoodItem> foods = foodItemRepository.findAll().stream()
                .filter(f -> f.getCanteen().getCollege().getId().equals(collegeId) && f.getIsAvailable() == 1)
                .limit(3)
                .collect(Collectors.toList());

        List<MLRecommendationDto.RecommendationItem> items = foods.stream()
                .map(f -> new MLRecommendationDto.RecommendationItem(
                        f.getName(), 0.90, f.getCategory().name(), f.getPrice().doubleValue(), f.getDescription()))
                .collect(Collectors.toList());

        return new MLRecommendationDto(
                "FALLBACK",
                "Curated campus favorites for your college",
                items
        );
    }
}
