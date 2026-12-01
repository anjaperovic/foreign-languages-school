/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.StudentDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Student;
import org.springframework.stereotype.Component;

@Component
public class StudentMapper {
    public StudentDto toDto(Student entity) {
        if (entity == null) return null;
        StudentDto dto = new StudentDto();
        dto.setId(entity.getId());
        dto.setIme(entity.getIme());
        dto.setPrezime(entity.getPrezime());
        dto.setKorisnickoIme(entity.getKorisnickoIme());
        if (entity.getGrad() != null) {
            dto.setGradId(entity.getGrad().getId());
            dto.setGradNaziv(entity.getGrad().getNaziv());
        }
        dto.setUloga(entity.getUloga());
        return dto;
    }

    public Student toEntity(StudentDto dto) {
        if (dto == null) return null;
        Student entity = new Student();
        entity.setId(dto.getId());
        entity.setIme(dto.getIme());
        entity.setPrezime(dto.getPrezime());
        entity.setKorisnickoIme(dto.getKorisnickoIme());
        entity.setLozinka(dto.getLozinka());
        entity.setUloga(dto.getUloga());
        return entity;
    }
}