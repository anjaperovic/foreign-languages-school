/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.mapper;

import njt.SKOLA_STRANIH_JEZIKA.dto.UpisDto;
import njt.SKOLA_STRANIH_JEZIKA.dto.StavkaUpisaDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Upis;
import njt.SKOLA_STRANIH_JEZIKA.entity.StavkaUpisa;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class UpisMapper {

    private final StavkaUpisaMapper stavkaMapper;

    public UpisMapper(StavkaUpisaMapper stavkaMapper) {
        this.stavkaMapper = stavkaMapper;
    }

    public UpisDto toDto(Upis entity) {
        if (entity == null) return null;

        UpisDto dto = new UpisDto();
        dto.setId(entity.getId());
        dto.setStudentId(entity.getStudent().getId());
        dto.setDatumUpisa(entity.getDatumUpisa());
        dto.setStavke(entity.getStavke().stream()
                .map(stavkaMapper::toDto)
                .collect(Collectors.toList()));

        return dto;
    }
}