package com.campusflow.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import java.util.HashMap;
import java.util.Map;

@Configuration
@ConfigurationProperties(prefix = "campusflow")
public class CollegeDomainProperties {

    private Map<String, String> collegeDomains = new HashMap<>();

    public Map<String, String> getCollegeDomains() {
        return collegeDomains;
    }

    public void setCollegeDomains(Map<String, String> collegeDomains) {
        this.collegeDomains = collegeDomains;
    }

    /**
     * Resolves the college code from email address domain.
     * E.g. "student@kce.ac.in" -> "KCE"
     */
    public String resolveCollegeCodeByEmail(String email) {
        if (email == null || !email.contains("@")) {
            return null;
        }
        String domain = email.substring(email.lastIndexOf("@") + 1).toLowerCase().trim();
        for (Map.Entry<String, String> entry : collegeDomains.entrySet()) {
            if (entry.getValue().equalsIgnoreCase(domain)) {
                return entry.getKey();
            }
        }
        return null;
    }
}
