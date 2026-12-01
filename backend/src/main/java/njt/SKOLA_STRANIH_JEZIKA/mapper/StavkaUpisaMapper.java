/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.StavkaUpisaDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.StavkaUpisa;
import org.springframework.stereotype.Component;

@Component
public class StavkaUpisaMapper {

    public StavkaUpisaDto toDto(StavkaUpisa entity) {
        if (entity == null) return null;
        StavkaUpisaDto dto = new StavkaUpisaDto();
        dto.setKursId(entity.getKurs().getId());
        dto.setProfesorId(entity.getProfesor().getId());
        dto.setStatus(entity.getIzracunatiStatus()); 
        return dto;
    }

    public StavkaUpisa toEntity(StavkaUpisaDto dto) {
        if (dto == null) return null;
        StavkaUpisa entity = new StavkaUpisa();
        entity.setRucniStatus(dto.getStatus()); 
        return entity;
    }
}