/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto;

import njt.SKOLA_STRANIH_JEZIKA.entity.Uloga;

public class StudentDto {
    private Long id;
    private String ime;
    private String prezime;
    private String korisnickoIme;
    private String lozinka; // Potrebna nam je samo pri registraciji
    private Long gradId; // ID grada za slanje podataka
    private String gradNaziv; // Naziv grada za prikaz
    private Uloga uloga;

    public StudentDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getIme() { return ime; }
    public void setIme(String ime) { this.ime = ime; }
    public String getPrezime() { return prezime; }
    public void setPrezime(String prezime) { this.prezime = prezime; }
    public String getKorisnickoIme() { return korisnickoIme; }
    public void setKorisnickoIme(String korisnickoIme) { this.korisnickoIme = korisnickoIme; }
    public String getLozinka() { return lozinka; }
    public void setLozinka(String lozinka) { this.lozinka = lozinka; }
    public Long getGradId() { return gradId; }
    public void setGradId(Long gradId) { this.gradId = gradId; }
    public String getGradNaziv() { return gradNaziv; }
    public void setGradNaziv(String gradNaziv) { this.gradNaziv = gradNaziv; }
    public Uloga getUloga(){return uloga; }
    public void setUloga(Uloga uloga){this.uloga=uloga; }

}
