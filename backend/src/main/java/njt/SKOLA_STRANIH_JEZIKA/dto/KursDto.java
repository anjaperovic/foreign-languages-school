/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto;

import java.time.LocalDate;

public class KursDto {
    private Long id;
    private String naziv;
    private Double cena;
    private LocalDate datumPocetka;
    private Integer trajanjeNedelja;
    private Boolean online;
    private Long jezikId; // Samo ID jezika
    private String jezikNaziv; // Naziv jezika za lakši prikaz na frontendu

    public KursDto() {}

    // Getteri i Setteri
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
    public Long getJezikId() { return jezikId; }
    public void setJezikId(Long jezikId) { this.jezikId = jezikId; }
    public String getJezikNaziv() { return jezikNaziv; }
    public void setJezikNaziv(String jezikNaziv) { this.jezikNaziv = jezikNaziv; }
}
