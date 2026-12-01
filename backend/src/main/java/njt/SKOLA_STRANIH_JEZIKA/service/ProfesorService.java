/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.ProfesorDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Profesor;
import njt.SKOLA_STRANIH_JEZIKA.mapper.ProfesorMapper;
import njt.SKOLA_STRANIH_JEZIKA.repository.ProfesorRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class ProfesorService {

    private final ProfesorRepository profesorRepository;
    private final ProfesorMapper profesorMapper;

    public ProfesorService(ProfesorRepository pr, ProfesorMapper pm) {
        this.profesorRepository = pr;
        this.profesorMapper = pm;
    }

    public List<ProfesorDto> findAll() {
        return profesorRepository.findAll().stream()
                .map(profesorMapper::toDto)
                .collect(Collectors.toList());
    }

    public ProfesorDto findById(Long id) {
        Profesor profesor = profesorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profesor sa ID-em " + id + " nije pronađen."));
        return profesorMapper.toDto(profesor);
    }

    @Transactional
    public ProfesorDto save(ProfesorDto dto) {
        Profesor entity = profesorMapper.toEntity(dto);
        Profesor saved = profesorRepository.save(entity);
        return profesorMapper.toDto(saved);
    }

    @Transactional
    public void deleteById(Long id) {
        if (!profesorRepository.existsById(id)) {
            throw new RuntimeException("Ne može se obrisati. Profesor ne postoji.");
        }
        profesorRepository.deleteById(id);
    }
}