/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.JezikDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Jezik;
import org.springframework.stereotype.Component;

@Component
public class JezikMapper {

    public JezikDto toDto(Jezik entity) {
        if (entity == null) return null;
        return new JezikDto(entity.getId(), entity.getNaziv());
    }

    public Jezik toEntity(JezikDto dto) {
        if (dto == null) return null;
        Jezik entity = new Jezik();
        entity.setId(dto.getId());
        entity.setNaziv(dto.getNaziv());
        return entity;
    }
}