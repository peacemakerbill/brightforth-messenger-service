package com.brightforth.messenger.config;

import com.brightforth.messenger.clients.AuthInternalClient;
import com.brightforth.messenger.clients.AuthServiceClient;
import com.brightforth.messenger.clients.HttpClients;
import java.time.Duration;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;

@Configuration
@EnableAsync
public class HubConfig {

    @Bean
    AuthServiceClient authServiceClient(@Value("${auth.service.url:http://localhost:9101}") String authUrl) {
        return HttpClients.asUser(AuthServiceClient.class, authUrl, Duration.ofSeconds(10));
    }

    @Bean
    AuthInternalClient authInternalClient(@Value("${auth.service.url:http://localhost:9101}") String authUrl,
                                          @Value("${internal.api-key}") String internalKey) {
        return HttpClients.internal(AuthInternalClient.class, authUrl, internalKey, Duration.ofSeconds(10));
    }
}
