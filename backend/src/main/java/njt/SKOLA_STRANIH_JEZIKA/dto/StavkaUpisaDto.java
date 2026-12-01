/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto;

public class StavkaUpisaDto {
    private Long kursId;
    private Long profesorId;
    private String status;

    // Geteri i setteri
    public Long getKursId() { return kursId; }
    public void setKursId(Long kursId) { this.kursId = kursId; }
    public Long getProfesorId() { return profesorId; }
    public void setProfesorId(Long profesorId) { this.profesorId = profesorId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}