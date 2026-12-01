/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto;

import java.time.LocalDate;
import java.util.List;

public class UpisDto {
    private Long id;
    private LocalDate datumUpisa;
    private Long studentId;
    private List<StavkaUpisaDto> stavke;

    // Geteri i setteri
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDate getDatumUpisa() { return datumUpisa; }
    public void setDatumUpisa(LocalDate datumUpisa) { this.datumUpisa = datumUpisa; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public List<StavkaUpisaDto> getStavke() { return stavke; }
    public void setStavke(List<StavkaUpisaDto> stavke) { this.stavke = stavke; }
}
