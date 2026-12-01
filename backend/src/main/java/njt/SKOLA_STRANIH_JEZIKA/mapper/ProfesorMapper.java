/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import java.util.stream.Collectors;
import njt.SKOLA_STRANIH_JEZIKA.dto.ProfesorDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Profesor;
import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import org.springframework.stereotype.Component;

@Component
public class ProfesorMapper {
    public ProfesorDto toDto(Profesor entity) {
        if (entity == null) return null;
        ProfesorDto dto = new ProfesorDto();
        dto.setId(entity.getId());
        dto.setIme(entity.getIme());
        dto.setPrezime(entity.getPrezime());
        dto.setKorisnickoIme(entity.getKorisnickoIme());
        if (entity.getSertifikati() != null) {
                    dto.setSertifikati(entity.getSertifikati());
                }  
        dto.setUloga(entity.getUloga());
        return dto;
    }

    public Profesor toEntity(ProfesorDto dto) {
        if (dto == null) return null;
        Profesor entity = new Profesor();
        entity.setId(dto.getId());
        entity.setIme(dto.getIme());
        entity.setPrezime(dto.getPrezime());
        entity.setKorisnickoIme(dto.getKorisnickoIme());
        entity.setLozinka(dto.getLozinka());
        if (dto.getSertifikati() != null) {
            entity.setSertifikati(dto.getSertifikati());
        }
        entity.setUloga(dto.getUloga());
        return entity;
    }
}
