/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "kursevi")
public class Kurs {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "naziv")
    private String naziv;

    @Column(nullable = false)
    private Double cena;

    @Column(name = "datum_pocetka")
    private LocalDate datumPocetka;

    @Column(name = "trajanje_nedelja")
    private Integer trajanjeNedelja; 

    private Boolean online; 

    @ManyToOne
    @JoinColumn(name = "jezik_id", nullable = false)
    private Jezik jezik; 

    // Konstruktori
    public Kurs() {}

    public Kurs(String naziv, Double cena, LocalDate datumPocetka, Integer trajanjeNedelja, Boolean online, Jezik jezik) {
        this.naziv=naziv;
        this.cena = cena;
        this.datumPocetka = datumPocetka;
        this.trajanjeNedelja = trajanjeNedelja;
        this.online = online;
        this.jezik = jezik;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNaziv() { return naziv; }
    public void setNaziv(String naziv) { this.naziv = naziv; }

    public Double getCena() { return cena; }
    public void setCena(Double cena) { this.cena = cena; }

    public LocalDate getDatumPocetka() { return datumPocetka; }
    public void setDatumPocetka(LocalDate datumPocetka) { this.datumPocetka = datumPocetka; }

    public Integer getTrajanjeNedelja() { return trajanjeNedelja; }
    public void setTrajanjeNedelja(Integer trajanjeNedelja) { this.trajanjeNedelja = trajanjeNedelja; }

    public Boolean getOnline() { return online; }
    public void setOnline(Boolean online) { this.online = online; }

    public Jezik getJezik() { return jezik; }
    public void setJezik(Jezik jezik) { this.jezik = jezik; }
}
