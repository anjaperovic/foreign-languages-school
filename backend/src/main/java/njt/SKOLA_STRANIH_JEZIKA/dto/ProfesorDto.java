/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto;

import java.util.List;
import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import njt.SKOLA_STRANIH_JEZIKA.entity.Uloga;

public class ProfesorDto {
    private Long id;
    private String ime;
    private String prezime;
    private String korisnickoIme;
    private String lozinka;
    private List<Sertifikat> sertifikati; 
    private Uloga uloga;

    public ProfesorDto() {}
    public ProfesorDto(Long id, String ime, String prezime, String korisnickoIme, List<Sertifikat> sertifikati, Uloga uloga) {
        this.id = id;
        this.ime = ime;
        this.prezime = prezime;
        this.korisnickoIme = korisnickoIme;
        this.sertifikati = sertifikati;
        this.uloga = uloga;
    }

    // Geteri i setteri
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

    public List<Sertifikat> getSertifikati() { return sertifikati; }
    public void setSertifikati(List<Sertifikat> sertifikati) { this.sertifikati = sertifikati; }
    
    public Uloga getUloga(){return uloga; }
    public void setUloga(Uloga uloga){this.uloga=uloga; }
}