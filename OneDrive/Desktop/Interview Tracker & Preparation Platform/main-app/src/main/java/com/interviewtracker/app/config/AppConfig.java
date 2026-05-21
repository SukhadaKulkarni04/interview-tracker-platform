package com.interviewtracker.app.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class AppConfig {

    // RestTemplate is used to make HTTP calls to the notification service
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}
