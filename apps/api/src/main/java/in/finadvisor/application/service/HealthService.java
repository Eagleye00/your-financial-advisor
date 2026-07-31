package in.finadvisor.application.service;
import in.finadvisor.application.port.in.HealthQuery;
import org.springframework.stereotype.Service;
@Service public class HealthService implements HealthQuery { public String status() { return "ok"; } }
