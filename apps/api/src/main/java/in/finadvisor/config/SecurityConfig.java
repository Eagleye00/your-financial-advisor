package in.finadvisor.config;
import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
@Configuration public class SecurityConfig {
  @Bean SecurityFilterChain security(HttpSecurity http) throws Exception { return http.csrf(csrf -> csrf.disable()).sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS)).authorizeHttpRequests(a -> a.requestMatchers("/actuator/health", "/api/v1/auth/**").permitAll().anyRequest().authenticated()).build(); }
  @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
}
