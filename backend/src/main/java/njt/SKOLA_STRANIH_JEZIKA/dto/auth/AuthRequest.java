/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto.auth;
import jakarta.validation.constraints.NotBlank;
import com.fasterxml.jackson.annotation.JsonProperty;

public class AuthRequest { 

    @NotBlank(message = "Korisničko ime je obavezno.")
    @JsonProperty("username") // React šalje "username", Java čita u korisnickoIme
    private String korisnickoIme; 

    @NotBlank(message = "Lozinka je obavezna.")
    @JsonProperty("password") // React šalje "password", Java čita u lozinka
    private String lozinka; 

    public String getKorisnickoIme() { return korisnickoIme; } 
    public void setKorisnickoIme(String korisnickoIme) { this.korisnickoIme = korisnickoIme; } 
    public String getLozinka() { return lozinka; } 
    public void setLozinka(String lozinka) { this.lozinka = lozinka; } 
}