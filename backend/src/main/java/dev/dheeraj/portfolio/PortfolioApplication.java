package dev.dheeraj.portfolio;
import java.util.Arrays;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
@SpringBootApplication
public class PortfolioApplication {
 public static void main(String[] args){ SpringApplication.run(PortfolioApplication.class,args); }

 /** Allows portfolio frontends (GitHub Pages and local Vite dev/preview) to call /api/** cross-origin. */
 @Bean
 WebMvcConfigurer corsConfigurer(@Value("${cors.allowed-origins}") String[] allowedOrigins) {
  String[] origins = Arrays.stream(allowedOrigins)
    .map(String::trim)
    .filter(s -> !s.isEmpty())
    .toArray(String[]::new);
  return new WebMvcConfigurer() {
   @Override
   public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/api/**")
      .allowedOrigins(origins)
      .allowedMethods("GET", "POST", "OPTIONS")
      .allowedHeaders("Content-Type", "Accept")
      .maxAge(3600);
   }
  };
 }
}
