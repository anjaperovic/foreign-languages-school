/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.GradDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Grad;
import njt.SKOLA_STRANIH_JEZIKA.mapper.GradMapper;
import njt.SKOLA_STRANIH_JEZIKA.repository.GradRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GradService {

    private final GradRepository gradRepository;
    private final GradMapper gradMapper;

    @Autowired
    public GradService(GradRepository gradRepository, GradMapper gradMapper) {
        this.gradRepository = gradRepository;
        this.gradMapper = gradMapper;
    }

    public List<GradDto> findAll() {
        return gradRepository.findAll()
                .stream()
                .map(gradMapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public GradDto save(GradDto dto) {
        if (dto.getNaziv() == null || dto.getNaziv().trim().isEmpty()) {
            throw new IllegalArgumentException("Naziv grada ne sme biti prazan.");
        }
        Grad entity = gradMapper.toEntity(dto);
        Grad saved = gradRepository.save(entity);
        return gradMapper.toDto(saved);
    }

    @Transactional
    public void deleteById(Long id) {
        if (!gradRepository.existsById(id)) {
            throw new RuntimeException("Grad sa ID-em " + id + " ne postoji.");
        }
        gradRepository.deleteById(id);
    }
}