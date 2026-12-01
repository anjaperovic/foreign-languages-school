/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "profesori")
public class Profesor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String ime;
    private String prezime;
    
    @Column(unique = true)
    private String korisnickoIme;
    
    private String lozinka;
    @ManyToMany
    @JoinTable(
      name = "profesor_sertifikat", 
      joinColumns = @JoinColumn(name = "profesor_id"),
      inverseJoinColumns = @JoinColumn(name = "sertifikat_id")
    )
    private List<Sertifikat> sertifikati;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "uloga")
    private Uloga uloga = Uloga.PROFESOR; 

    public Profesor() {}

    public Profesor(Long id, String ime, String prezime, String korisnickoIme, String lozinka, List<Sertifikat> sertifikati, Uloga uloga) {
        this.id = id;
        this.ime = ime;
        this.prezime = prezime;
        this.korisnickoIme = korisnickoIme;
        this.lozinka = lozinka;
        this.sertifikati = sertifikati;
        this.uloga = uloga;
    }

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
    public Uloga getUloga(){return uloga;}
    public void setUloga(Uloga uloga){this.uloga=uloga;}
    

}
