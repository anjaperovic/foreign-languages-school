/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.JezikDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Jezik;
import njt.SKOLA_STRANIH_JEZIKA.mapper.JezikMapper;
import njt.SKOLA_STRANIH_JEZIKA.repository.JezikRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JezikService {

    private final JezikRepository jezikRepository;
    private final JezikMapper jezikMapper;

    @Autowired
    public JezikService(JezikRepository jezikRepository, JezikMapper jezikMapper) {
        this.jezikRepository = jezikRepository;
        this.jezikMapper = jezikMapper;
    }

    public List<JezikDto> findAll() {
        return jezikRepository.findAll()
                .stream()
                .map(jezikMapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public JezikDto save(JezikDto dto) {
        if (dto.getNaziv() == null || dto.getNaziv().isEmpty()) {
            throw new IllegalArgumentException("Naziv jezika ne može biti prazan.");
        }
        Jezik entity = jezikMapper.toEntity(dto);
        Jezik saved = jezikRepository.save(entity);
        return jezikMapper.toDto(saved);
    }
}