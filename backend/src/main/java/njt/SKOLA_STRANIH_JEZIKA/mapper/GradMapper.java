/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.GradDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Grad;
import org.springframework.stereotype.Component;

@Component
public class GradMapper {

    public GradDto toDto(Grad entity) {
        if (entity == null) return null;
        return new GradDto(entity.getId(), entity.getNaziv());
    }

    public Grad toEntity(GradDto dto) {
        if (dto == null) return null;
        Grad entity = new Grad();
        entity.setId(dto.getId());
        entity.setNaziv(dto.getNaziv());
        return entity;
    }
}