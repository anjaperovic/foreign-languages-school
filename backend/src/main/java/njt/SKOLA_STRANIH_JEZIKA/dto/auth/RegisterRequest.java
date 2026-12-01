/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto.auth;

/**
 *
 * @author anjap
 */
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


public class RegisterRequest {
    @NotBlank(message = "Ime je obavezno.")
    @JsonProperty("name") // React šalje "name"
    private String ime;
    
    @NotBlank(message = "Prezime je obavezno.")
    @JsonProperty("surname")
    private String prezime;

    @NotBlank(message = "Korisničko ime je obavezno.")
    @Size(min = 3, max = 50, message = "Korisničko ime mora imati između 3 i 50 karaktera.")
    @JsonProperty("username") 
    private String korisnickoIme;
    
    @NotBlank(message = "Lozinka je obavezna.")
    @Size(min = 6, max = 100, message = "Lozinka mora imati najmanje 6 karaktera.")
    @JsonProperty("password") 
    private String lozinka;

    public String getIme() { return ime; }
    public void setIme(String ime) { this.ime = ime; }
    public String getPrezime() { return prezime; }
    public void setPrezime(String prezime) { this.prezime = prezime; }
    public String getKorisnickoIme() { return korisnickoIme; }
    public void setKorisnickoIme(String korisnickoIme) { this.korisnickoIme = korisnickoIme; }
    public String getLozinka() { return lozinka; }
    public void setLozinka(String lozinka) { this.lozinka = lozinka; }
    
}