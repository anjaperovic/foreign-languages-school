/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.KursDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Kurs;
import njt.SKOLA_STRANIH_JEZIKA.entity.Jezik;
import njt.SKOLA_STRANIH_JEZIKA.mapper.KursMapper;
import njt.SKOLA_STRANIH_JEZIKA.repository.KursRepository;
import njt.SKOLA_STRANIH_JEZIKA.repository.JezikRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class KursService {

    private final KursRepository kursRepository;
    private final JezikRepository jezikRepository;
    private final KursMapper kursMapper;

    @Autowired
    public KursService(KursRepository kursRepository, JezikRepository jezikRepository, KursMapper kursMapper) {
        this.kursRepository = kursRepository;
        this.jezikRepository = jezikRepository;
        this.kursMapper = kursMapper;
    }

    public List<KursDto> findAll() {
        return kursRepository.findAll().stream()
                .map(kursMapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public KursDto save(KursDto dto) {
        // Validacija
        if (dto.getCena() != null && dto.getCena() < 0) {
            throw new IllegalArgumentException("Cena ne može biti negativna.");
        }

        // Provera da li jezik postoji
        Jezik jezik = jezikRepository.findById(dto.getJezikId())
                .orElseThrow(() -> new RuntimeException("Jezik sa ID-em " + dto.getJezikId() + " nije pronađen."));

        Kurs entity = kursMapper.toEntity(dto);
        entity.setJezik(jezik); // Povezujemo kurs sa pravim jezikom iz baze
        
        Kurs saved = kursRepository.save(entity);
        return kursMapper.toDto(saved);
    }
    
    public List<KursDto> findByJezikId(Long jezikId) {
        return kursRepository.findByJezikId(jezikId).stream()
                .map(kursMapper::toDto)
                .collect(Collectors.toList());
    }
    
    public KursDto findById(Long id) {
    return kursRepository.findById(id)
            .map(kursMapper::toDto)
            .orElse(null); 
}
}