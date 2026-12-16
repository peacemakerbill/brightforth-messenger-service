package com.brightforth.messenger.hub.config;

import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;

@Configuration
@EnableAsync
@EnableFeignClients(basePackages = "com.brightforth.messenger.hub.client")
public class HubConfig {
}
