/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.entity;

import njt.SKOLA_STRANIH_JEZIKA.entity.Student;
 import njt.SKOLA_STRANIH_JEZIKA.entity.Profesor; 
public class Korisnik { 
    
    private Long id;
    private String username;
    private String passwordHash;
    private String email; 
    private Uloga role;
    private boolean enabled;
    
    // Referenca na originalni entitet (Student ili Profesor)
    private final Object entity; 

 
    public Korisnik() { 
        this.entity = null; 
    } 

    public Korisnik(Student student) {
        this.entity = student;
        this.id = student.getId();
        this.username = student.getKorisnickoIme(); 
        this.passwordHash = student.getLozinka();      
        this.role = Uloga.STUDENT;
        this.enabled = true; // nemam isEnabled polje u bazi, stavljam true da nalog bude aktivan
    }

  
    public Korisnik(Profesor profesor) {
        this.entity = profesor;
        this.id = profesor.getId();
        this.username = profesor.getKorisnickoIme();
        this.passwordHash = profesor.getLozinka();
        this.role = Uloga.PROFESOR;
        this.enabled = true;
    }
    

    // Geteri i seteri
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    
    
    
    public Uloga getRole() { return role; } 
    public void setRole(Uloga role) { this.role = role; }
    
    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    
    public Object getEntity() { return entity; }
}
