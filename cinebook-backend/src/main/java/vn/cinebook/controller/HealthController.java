package vn.cinebook.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import vn.cinebook.model.HealthStatus;
import vn.cinebook.service.HealthService;

@RestController
public class HealthController {
    private final HealthService healthService;

    public HealthController(HealthService healthService) {
        this.healthService = healthService;
    }

    @GetMapping("/api/health")
    public HealthStatus health() {
        return healthService.currentStatus();
    }
}
