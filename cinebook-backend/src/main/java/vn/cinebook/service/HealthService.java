package vn.cinebook.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import vn.cinebook.model.HealthStatus;

@Service
public class HealthService {
    private final String applicationName;

    public HealthService(@Value("${spring.application.name}") String applicationName) {
        this.applicationName = applicationName;
    }

    public HealthStatus currentStatus() {
        return new HealthStatus(applicationName, "UP");
    }
}
