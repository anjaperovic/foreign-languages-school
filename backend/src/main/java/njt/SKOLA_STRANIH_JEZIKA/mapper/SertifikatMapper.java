/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.SertifikatDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import org.springframework.stereotype.Component;

@Component
public class SertifikatMapper {

    public SertifikatDto toDto(Sertifikat entity) {
        if (entity == null) return null;

        SertifikatDto dto = new SertifikatDto();
        dto.setId(entity.getId());
        dto.setNaziv(entity.getNaziv());
        return dto;
    }

    public Sertifikat toEntity(SertifikatDto dto) {
        if (dto == null) return null;

        Sertifikat entity = new Sertifikat();
        entity.setId(dto.getId());
        entity.setNaziv(dto.getNaziv());
        return entity;
    }
}
