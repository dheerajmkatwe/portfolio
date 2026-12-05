package dev.dheeraj.portfolio;
import java.time.Instant;
import java.util.*;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
@RestController
@RequestMapping("/api")
public class ContactController {
 private final ObjectProvider<ContactRepository> repositories;
 private final Map<String,ArrayDeque<Instant>> attempts=new HashMap<>();
 public ContactController(ObjectProvider<ContactRepository> repositories){this.repositories=repositories;}
 @GetMapping("/health") public Map<String,String> health(){return Map.of("status","ok");}
 @GetMapping("/contact/config") public Map<String,String> config(){return Map.of("mode",repositories.getIfAvailable()==null?"mailto":"inbox");}
 public record Message(@NotBlank @Size(min=2,max=100) String name,@NotBlank @Email @Size(max=254) String email,@NotBlank @Size(min=3,max=150) String subject,@NotBlank @Size(min=10,max=3000) String message,String website){}
 @PostMapping("/contact") public ResponseEntity<Map<String,String>> contact(@Valid @RequestBody Message m,HttpServletRequest request){
  if(m.website()!=null&&!m.website().isBlank()||m.name().trim().length()<2||m.subject().trim().length()<3||m.message().trim().length()<10)return response(400,"Please check the form fields.");
  if(!allow(request.getRemoteAddr()))return response(429,"Too many requests. Please try again later.");
  var repo=repositories.getIfAvailable();if(repo==null)return response(503,"Inbox is disabled. Please use email directly.");
  try{repo.save(new ContactMessage(m.name().trim(),m.email().trim(),m.subject().trim(),m.message().trim()));if ("true".equalsIgnoreCase(System.getenv("FORMSPREE_ENABLED"))) {
    boolean accepted = forwardToFormspree(m);
    return ResponseEntity.ok(Map.of("message","Message saved to the portfolio inbox.","formspree",accepted?"accepted":"unconfirmed"));
}
return response(200,"Message saved to the portfolio inbox.");}catch(RuntimeException e){return response(500,"Message storage could not be confirmed.");}
 }
 private static ResponseEntity<Map<String,String>> response(int code,String message){return ResponseEntity.status(code).body(Map.of("message",message));}
 private synchronized boolean allow(String ip){Instant now=Instant.now(), cutoff=now.minusSeconds(600);attempts.values().forEach(q->{while(!q.isEmpty()&&!q.peekFirst().isAfter(cutoff))q.removeFirst();});attempts.entrySet().removeIf(e->e.getValue().isEmpty());if(attempts.size()>=10000&&!attempts.containsKey(ip))return false;var q=attempts.computeIfAbsent(ip,k->new ArrayDeque<>());if(q.size()>=3)return false;q.addLast(now);return true;}

 private boolean forwardToFormspree(Message m) {
    try {
        var client = java.net.http.HttpClient.newBuilder()
            .connectTimeout(java.time.Duration.ofSeconds(10))
            .build();
        var payload = new com.fasterxml.jackson.databind.ObjectMapper()
            .writeValueAsString(Map.of(
                "name",m.name().trim(),
                "email",m.email().trim(),
                "subject",m.subject().trim(),
                "message",m.message().trim()
            ));
        var req = java.net.http.HttpRequest.newBuilder()
            .uri(java.net.URI.create("https://formspree.io/f/moedzbzj"))
            .header("Content-Type","application/json")
            .header("Accept","application/json")
            .header("Referer","https://dheerajmkatwe.github.io/portfolio/")
            .timeout(java.time.Duration.ofSeconds(15))
            .POST(java.net.http.HttpRequest.BodyPublishers.ofString(payload))
            .build();
        var result = client.send(req,java.net.http.HttpResponse.BodyHandlers.discarding());
        return result.statusCode() >= 200 && result.statusCode() < 300;
    } catch (InterruptedException ex) {
        Thread.currentThread().interrupt();
        return false;
    } catch (Exception ex) {
        return false;
    }
 }
}
