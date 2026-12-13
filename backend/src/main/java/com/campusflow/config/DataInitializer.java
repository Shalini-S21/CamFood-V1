package com.campusflow.config;

import com.campusflow.entity.*;
import com.campusflow.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.ArrayList;

@Configuration
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    @Bean
    public CommandLineRunner initDatabase(
            CollegeRepository collegeRepository,
            UserRepository userRepository,
            CanteenRepository canteenRepository,
            FoodItemRepository foodItemRepository,
            TokenOrderRepository tokenOrderRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            if (collegeRepository.count() > 0) {
                log.info("Database contains existing schema. Ensuring comprehensive 10+ foods and 10+ snacks per canteen...");
                List<Canteen> allCanteens = canteenRepository.findAll();
                for (Canteen c : allCanteens) {
                    seedFullCatalogForCanteen(c, foodItemRepository);
                }

                // Ensure at least one flash offer exists
                List<FoodItem> existingFoods = foodItemRepository.findAll();
                if (existingFoods.stream().noneMatch(f -> f.getIsOffer() != null && f.getIsOffer() == 1)) {
                    if (!existingFoods.isEmpty()) {
                        FoodItem offerItem = existingFoods.get(0);
                        offerItem.setIsOffer(1);
                        offerItem.setOfferPercent(30);
                        double disc = offerItem.getPrice().doubleValue() * 0.70;
                        offerItem.setDiscountedPrice(BigDecimal.valueOf(Math.round(disc * 100.0) / 100.0));
                        foodItemRepository.save(offerItem);
                    }
                }
                log.info("Finished menu catalog check: Total food items across canteens = {}", foodItemRepository.count());
                return;
            }

            log.info("Seeding initial data into database matching Oracle schema & seed specs...");

            // 1. Seed 3 Colleges
            College kce = collegeRepository.save(new College(
                    "KCE",
                    "Karpagam College of Engineering",
                    "kce.ac.in",
                    "Myleripalayam, Othakkalmandapam, Coimbatore, Tamil Nadu 641032"
            ));

            College kit = collegeRepository.save(new College(
                    "KIT",
                    "Karpagam Institute of Technology",
                    "kit.ac.in",
                    "L&T Bypass Road, Seerapalayam Village, Eachanari, Coimbatore 641105"
            ));

            College kahe = collegeRepository.save(new College(
                    "KAHE",
                    "Karpagam Academy of Higher Education",
                    "kahe.edu.in",
                    "Pollachi Main Road, Eachanari Post, Coimbatore, Tamil Nadu 641021"
            ));

            log.info("Seeded 3 Colleges: KCE, KIT, KAHE");

            // 2. Seed Users
            String defaultPassword = passwordEncoder.encode("password123");

            // Students for all colleges
            User studentKce = userRepository.save(new User(
                    "Shalini S",
                    "shalini@kce.ac.in",
                    defaultPassword,
                    UserRole.STUDENT,
                    kce
            ));

            User studentKit = userRepository.save(new User(
                    "Priya Dharshini",
                    "priya@kit.ac.in",
                    defaultPassword,
                    UserRole.STUDENT,
                    kit
            ));

            User studentKahe = userRepository.save(new User(
                    "Vignesh R",
                    "vignesh@kahe.edu.in",
                    defaultPassword,
                    UserRole.STUDENT,
                    kahe
            ));

            // Vendors (5 vendors for 5 canteens)
            User vendor1Kce = userRepository.save(new User(
                    "KCE Main Canteen Vendor",
                    "vendor1.kce@kce.ac.in",
                    defaultPassword,
                    UserRole.VENDOR,
                    kce
            ));

            User vendor2Kce = userRepository.save(new User(
                    "KCE Snack & Juice Vendor",
                    "vendor2.kce@kce.ac.in",
                    defaultPassword,
                    UserRole.VENDOR,
                    kce
            ));

            User vendorKit = userRepository.save(new User(
                    "KIT Food Court Vendor",
                    "vendor1.kit@kit.ac.in",
                    defaultPassword,
                    UserRole.VENDOR,
                    kit
            ));

            User vendor1Kahe = userRepository.save(new User(
                    "KAHE Main Dining Vendor",
                    "vendor1.kahe@kahe.edu.in",
                    defaultPassword,
                    UserRole.VENDOR,
                    kahe
            ));

            User vendor2Kahe = userRepository.save(new User(
                    "KAHE Cafeteria Vendor",
                    "vendor2.kahe@kahe.edu.in",
                    defaultPassword,
                    UserRole.VENDOR,
                    kahe
            ));

            // Admin user
            User admin = userRepository.save(new User(
                    "CampusFlow System Administrator",
                    "admin@campusflow.edu",
                    defaultPassword,
                    UserRole.ADMIN,
                    null
            ));

            log.info("Seeded Users across all 3 colleges and 5 vendors");

            // 3. Seed Canteens
            Canteen kceMain = canteenRepository.save(new Canteen(
                    kce,
                    "KCE Main Cafeteria",
                    "Ground Floor, Near Mechanical Engineering Block",
                    vendor1Kce
            ));

            Canteen kceSnack = canteenRepository.save(new Canteen(
                    kce,
                    "KCE Snack & Juice Corner",
                    "Central Plaza, Opposite Central Library",
                    vendor2Kce
            ));

            Canteen kitFoodCourt = canteenRepository.save(new Canteen(
                    kit,
                    "KIT Food Court",
                    "Near Main Auditorium Complex",
                    vendorKit
            ));

            Canteen kaheDining = canteenRepository.save(new Canteen(
                    kahe,
                    "KAHE Main Dining Hall",
                    "Opposite Science & Humanities Block",
                    vendor1Kahe
            ));

            Canteen kaheCafe = canteenRepository.save(new Canteen(
                    kahe,
                    "KAHE South Express Cafeteria",
                    "South Gate Complex",
                    vendor2Kahe
            ));

            log.info("Seeded 5 Canteens: KCE (2), KIT (1), KAHE (2)");

            // 4. Seed Comprehensive Menu (12 Foods + 12 Snacks) for all canteens
            seedFullCatalogForCanteen(kceMain, foodItemRepository);
            seedFullCatalogForCanteen(kceSnack, foodItemRepository);
            seedFullCatalogForCanteen(kitFoodCourt, foodItemRepository);
            seedFullCatalogForCanteen(kaheDining, foodItemRepository);
            seedFullCatalogForCanteen(kaheCafe, foodItemRepository);

            log.info("Seeded 10+ Foods and 10+ Snacks for all canteens");

            // 5. Seed Initial Demo Token Orders for KCE
            List<FoodItem> kceFoods = foodItemRepository.findAll();
            if (!kceFoods.isEmpty()) {
                FoodItem firstItem = kceFoods.get(0);
                TokenOrder token1 = new TokenOrder(101L, kceMain, studentKce, firstItem, 1, firstItem.getPrice());
                token1.setStatus(TokenStatus.WAITING);
                tokenOrderRepository.save(token1);
            }

            log.info("CampusFlow Initialization complete: 3 Colleges, 5 Canteens, 5 Vendors, Seeded Foods & Tokens!");
        };
    }

    private void seedFullCatalogForCanteen(Canteen canteen, FoodItemRepository repo) {
        // --- 12 FOOD MEALS ---
        ensureItem(repo, canteen, "Chicken Biryani Special", FoodCategory.FOOD, 120.00, 620, 32.0,
                "Aromatic long-grain basmati biryani cooked with tender chicken pieces, saffron & spiced gravy", false, 0);

        ensureItem(repo, canteen, "Chicken Fried Rice", FoodCategory.FOOD, 90.00, 520, 24.0,
                "Wok-tossed aromatic rice with shredded chicken, scrambled eggs, spring onions & oriental soy glaze", true, 20);

        ensureItem(repo, canteen, "Paneer Butter Masala & Parotta", FoodCategory.FOOD, 85.00, 480, 18.0,
                "Two flaky layered Malabar parottas served with rich creamy paneer butter gravy", false, 0);

        ensureItem(repo, canteen, "Egg Noodles Schezwan", FoodCategory.FOOD, 80.00, 460, 19.0,
                "Stir-fried noodles tossed with eggs, crunchy julienned veggies and fiery schezwan chili sauce", false, 0);

        ensureItem(repo, canteen, "South Indian Special Meals Thali", FoodCategory.FOOD, 70.00, 510, 16.0,
                "Steamed ponni rice, drumstick sambar, pepper rasam, vegetable kootu, poriyal, curd & appalam", false, 0);

        ensureItem(repo, canteen, "Ghee Roast Masala Dosa", FoodCategory.FOOD, 55.00, 380, 9.0,
                "Crispy golden rice crepe roasted in pure desi ghee, stuffed with potato masala and 3 chutneys", false, 0);

        ensureItem(repo, canteen, "Grilled Chicken Rice Bowl", FoodCategory.FOOD, 110.00, 490, 38.0,
                "Healthy gym-freak high-protein bowl with herb-marinated grilled chicken breast & brown rice", false, 0);

        ensureItem(repo, canteen, "Mushroom Biryani", FoodCategory.FOOD, 85.00, 430, 13.0,
                "Fragrant spiced basmati rice infused with tender button mushrooms, fried onions & mint raita", true, 25);

        ensureItem(repo, canteen, "Chole Bhature (2 pcs)", FoodCategory.FOOD, 65.00, 550, 15.0,
                "Fluffy deep-fried golden bhature served with spiced Punjabi chickpea masala & pickled onions", false, 0);

        ensureItem(repo, canteen, "Curd Rice with Pomegranate", FoodCategory.FOOD, 40.00, 320, 8.0,
                "Tempered soothing yoghurt rice topped with mustard seeds, curry leaves, pomegranate & pickle", false, 0);

        ensureItem(repo, canteen, "Veg Schezwan Fried Rice", FoodCategory.FOOD, 75.00, 420, 11.0,
                "Wok-tossed basmati rice with diced bell peppers, baby corn, spring onions & spicy schezwan sauce", false, 0);

        ensureItem(repo, canteen, "Malabar Chicken Curry & 3 Chapatis", FoodCategory.FOOD, 95.00, 470, 29.0,
                "Whole wheat soft chapatis served with coconut-infused authentic Kerala style chicken gravy", false, 0);

        // --- 12 SNACKS & DRINKS ---
        ensureItem(repo, canteen, "Crispy Samosa (2 pcs)", FoodCategory.SNACK, 25.00, 210, 5.0,
                "Golden flaky crust pockets stuffed with spiced potato masala and green peas, served with mint chutney", false, 0);

        ensureItem(repo, canteen, "Veg Cheese Grilled Sandwich", FoodCategory.SNACK, 50.00, 320, 11.0,
                "Toasted triple-layer sandwich packed with sliced tomatoes, cucumbers, melted cheese & herb spread", false, 0);

        ensureItem(repo, canteen, "Crispy Chicken Burger", FoodCategory.SNACK, 75.00, 390, 21.0,
                "Golden crumbed chicken patty with crisp lettuce, sliced tomato, cheese and tangy burger mayo", true, 15);

        ensureItem(repo, canteen, "Medhu Vada (2 pcs) with Sambar", FoodCategory.SNACK, 30.00, 240, 8.0,
                "Crisp golden lentil doughnuts served piping hot with coconut chutney and aromatic sambar", false, 0);

        ensureItem(repo, canteen, "Egg Puff & Chicken Puff", FoodCategory.SNACK, 30.00, 280, 12.0,
                "Bakery fresh layered puff pastry filled with spiced egg masala and caramelized onions", false, 0);

        ensureItem(repo, canteen, "Thick Cold Coffee with Ice Cream", FoodCategory.SNACK, 45.00, 210, 6.0,
                "Creamy blend of roasted espresso, cold milk, and a scoop of vanilla ice cream topped with chocolate drizzle", false, 0);

        ensureItem(repo, canteen, "Masala Ginger Cardamom Tea", FoodCategory.SNACK, 15.00, 85, 2.5,
                "Freshly brewed hot chai infused with crushed fresh ginger, green cardamom and cloves", false, 0);

        ensureItem(repo, canteen, "Fresh Watermelon Juice", FoodCategory.SNACK, 35.00, 95, 1.5,
                "100% natural freshly pressed watermelon juice with a splash of lime and fresh mint", false, 0);

        ensureItem(repo, canteen, "Chocolate Milkshake", FoodCategory.SNACK, 50.00, 290, 9.0,
                "Rich velvety dark chocolate milkshake blended with chocolate syrup and cocoa flakes", false, 0);

        ensureItem(repo, canteen, "Peri-Peri French Fries", FoodCategory.SNACK, 45.00, 260, 4.0,
                "Crispy golden salted fries dusted with fiery peri-peri seasoning, served with creamy garlic dip", false, 0);

        ensureItem(repo, canteen, "Paneer Tikka Frankie Wrap", FoodCategory.SNACK, 55.00, 310, 14.0,
                "Soft roll stuffed with grilled paneer cubes, chopped capsicum, onions & zesty mint mayo", false, 0);

        ensureItem(repo, canteen, "Banana Peanut Protein Smoothie", FoodCategory.SNACK, 60.00, 280, 22.0,
                "Gym-friendly energy shake blended with ripe bananas, natural peanut butter and milk", false, 0);
    }

    private void ensureItem(FoodItemRepository repo, Canteen canteen, String name, FoodCategory cat,
                            double price, int calories, double protein, String desc, boolean isOffer, int offerPercent) {
        boolean exists = repo.findAll().stream().anyMatch(f ->
                f.getCanteen() != null && f.getCanteen().getId().equals(canteen.getId()) && f.getName().equalsIgnoreCase(name));

        if (!exists) {
            FoodItem item = new FoodItem(canteen, name, cat, BigDecimal.valueOf(price), 1, desc);
            item.setCalories(calories);
            item.setProteinGrams(protein);
            item.setRemainingStock(45);
            if (isOffer) {
                item.setIsOffer(1);
                item.setOfferPercent(offerPercent);
                double disc = price * (1.0 - (offerPercent / 100.0));
                item.setDiscountedPrice(BigDecimal.valueOf(Math.round(disc * 100.0) / 100.0));
            } else {
                item.setIsOffer(0);
                item.setOfferPercent(0);
                item.setDiscountedPrice(null);
            }
            repo.save(item);
        }
    }
}
