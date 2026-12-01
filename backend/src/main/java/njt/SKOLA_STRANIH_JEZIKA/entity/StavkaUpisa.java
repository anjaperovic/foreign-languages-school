/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "stavke_upisa")
public class StavkaUpisa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String rucniStatus;

    @ManyToOne
    @JoinColumn(name = "upis_id", nullable = false)
    private Upis upis;

    @ManyToOne
    @JoinColumn(name = "kurs_id", nullable = false)
    private Kurs kurs;

    @ManyToOne
    @JoinColumn(name = "profesor_id", nullable = false)
    private Profesor profesor;

    public StavkaUpisa() {
    }

    public StavkaUpisa(Long id, String rucniStatus, Upis upis, Kurs kurs, Profesor profesor) {
        this.id = id;
        this.rucniStatus = rucniStatus;
        this.upis = upis;
        this.kurs = kurs;
        this.profesor = profesor;
    }


    public String getIzracunatiStatus() {
        if (this.rucniStatus != null && !this.rucniStatus.isEmpty()) {
            return this.rucniStatus;
        }

        LocalDate danas = LocalDate.now();
        LocalDate pocetak = this.kurs.getDatumPocetka();
        LocalDate kraj = pocetak.plusWeeks(this.kurs.getTrajanjeNedelja());

        if (danas.isBefore(pocetak)) return "Prijavljen";
        if (danas.isAfter(kraj)) return "Završen";
        return "Aktivan";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getRucniStatus() { return rucniStatus; }
    public void setRucniStatus(String rucniStatus) { this.rucniStatus = rucniStatus; }
    public Upis getUpis() { return upis; }
    public void setUpis(Upis upis) { this.upis = upis; }
    public Kurs getKurs() { return kurs; }
    public void setKurs(Kurs kurs) { this.kurs = kurs; }
    public Profesor getProfesor() { return profesor; }
    public void setProfesor(Profesor profesor) { this.profesor = profesor; }
}