package dev.dheeraj.portfolio;
import jakarta.persistence.*;
import java.time.Instant;
@Entity
@Table(name="contact_messages")
public class ContactMessage {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,length=100) private String name;
 @Column(nullable=false,length=254) private String email;
 @Column(nullable=false,length=150) private String subject;
 @Column(nullable=false,length=3000) private String message;
 @Column(nullable=false) private Instant createdAt;
 protected ContactMessage(){}
 public ContactMessage(String name,String email,String subject,String message){this.name=name;this.email=email;this.subject=subject;this.message=message;this.createdAt=Instant.now();}
}
