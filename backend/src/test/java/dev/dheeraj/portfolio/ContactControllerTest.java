package dev.dheeraj.portfolio;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest
@AutoConfigureMockMvc
class ContactControllerTest {
 @Autowired MockMvc mvc;
 @Test void healthAndDefaultMode() throws Exception {
  mvc.perform(get("/api/health")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("ok"));
  mvc.perform(get("/api/contact/config")).andExpect(status().isOk()).andExpect(jsonPath("$.mode").value("mailto"));
 }
 @Test void invalidContactRejected() throws Exception {
  mvc.perform(post("/api/contact").contentType("application/json").content("{}" )).andExpect(status().isBadRequest());
 }
 @Test void validContactWithoutDatabaseDoesNotClaimDelivery() throws Exception {
  mvc.perform(post("/api/contact").contentType("application/json").content("""
    {"name":"Test User","email":"test@example.com","subject":"Test message","message":"This is a local test.","website":""}
    """)).andExpect(status().isServiceUnavailable());
 }
 @Test void corsAllowsConfiguredPortfolioOriginAndBlocksUntrustedOrigin() throws Exception {
  mvc.perform(options("/api/contact")
    .header("Origin", "https://dheerajmkatwe.github.io")
    .header("Access-Control-Request-Method", "POST")
    .header("Access-Control-Request-Headers", "Content-Type"))
    .andExpect(status().isOk())
    .andExpect(header().string("Access-Control-Allow-Origin", "https://dheerajmkatwe.github.io"));
  mvc.perform(get("/api/health")
    .header("Origin", "https://evil.example"))
    .andExpect(status().isForbidden());
 }
}
