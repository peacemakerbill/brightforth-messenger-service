package com.brightforth.messenger.config;

import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;

@Configuration
@EnableAsync
@EnableFeignClients(basePackages = "com.brightforth.messenger.clients")
public class HubConfig {
}
