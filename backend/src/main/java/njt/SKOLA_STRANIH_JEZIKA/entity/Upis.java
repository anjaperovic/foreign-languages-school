/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "upisi")
public class Upis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate datumUpisa;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    // CascadeType.ALL kad sacuvam upis, automatski se cuvaju i sve njegove stavke u bazu 
    @OneToMany(mappedBy = "upis", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<StavkaUpisa> stavke = new ArrayList<>();

    public Upis() {
    }

    public Upis(Long id, LocalDate datumUpisa, Student student, List<StavkaUpisa> stavke) {
        this.id = id;
        this.datumUpisa = datumUpisa;
        this.student = student;
        this.stavke = stavke;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDatumUpisa() {
        return datumUpisa;
    }

    public void setDatumUpisa(LocalDate datumUpisa) {
        this.datumUpisa = datumUpisa;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public List<StavkaUpisa> getStavke() {
        return stavke;
    }

    public void setStavke(List<StavkaUpisa> stavke) {
        this.stavke = stavke;
    }
}