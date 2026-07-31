package in.finadvisor.adapter.in.web;
import in.finadvisor.application.port.in.HealthQuery;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1") public class HealthController {
  private final HealthQuery health; public HealthController(HealthQuery health) { this.health = health; }
  @GetMapping("/health") public Map<String,String> get() { return Map.of("status", health.status()); }
}
