/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.KursDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Kurs;
import njt.SKOLA_STRANIH_JEZIKA.entity.Jezik;
import org.springframework.stereotype.Component;

@Component
public class KursMapper {

    public KursDto toDto(Kurs entity) {
        if (entity == null) return null;
        KursDto dto = new KursDto();
        dto.setId(entity.getId());
        dto.setNaziv(entity.getNaziv());
        dto.setCena(entity.getCena());
        dto.setDatumPocetka(entity.getDatumPocetka());
        dto.setTrajanjeNedelja(entity.getTrajanjeNedelja());
        dto.setOnline(entity.getOnline());
        if (entity.getJezik() != null) {
            dto.setJezikId(entity.getJezik().getId());
            dto.setJezikNaziv(entity.getJezik().getNaziv());
        }
        return dto;
    }

    public Kurs toEntity(KursDto dto) {
        if (dto == null) return null;
        Kurs entity = new Kurs();
        entity.setId(dto.getId());
        entity.setNaziv(dto.getNaziv());
        entity.setCena(dto.getCena());
        entity.setDatumPocetka(dto.getDatumPocetka());
        entity.setTrajanjeNedelja(dto.getTrajanjeNedelja());
        entity.setOnline(dto.getOnline());
        // Jezik će biti postavljen u Servisu
        return entity;
    }
}