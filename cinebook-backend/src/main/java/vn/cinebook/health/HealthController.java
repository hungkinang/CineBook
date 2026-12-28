package vn.cinebook.health;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    public record Health(String service, String status) {}

    @GetMapping("/api/health")
    public Health health() {
        return new Health("cinebook-backend", "UP");
    }
}