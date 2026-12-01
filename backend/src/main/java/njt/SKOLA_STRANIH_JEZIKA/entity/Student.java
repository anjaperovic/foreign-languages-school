/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "studenti")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String ime;
    private String prezime;
    
    @Column(unique = true)
    private String korisnickoIme;
    
    private String lozinka;
    @Enumerated(EnumType.STRING)
    @Column(name = "uloga")
    private Uloga uloga = Uloga.STUDENT; 
    
    @ManyToOne
    @JoinColumn(name = "grad_id", nullable = true)
    private Grad grad; 

    public Grad getGrad() { return grad; }
    public void setGrad(Grad grad) { this.grad = grad; }

    public Student() {}

    public Student(Long id, String ime, String prezime, String korisnickoIme, String lozinka, Uloga uloga) {
        this.id = id;
        this.ime = ime;
        this.prezime = prezime;
        this.korisnickoIme = korisnickoIme;
        this.lozinka = lozinka;
        this.uloga=uloga;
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
    public Uloga getUloga() {return uloga;}
    public void setUloga(Uloga uloga){this.uloga=uloga; }
}
