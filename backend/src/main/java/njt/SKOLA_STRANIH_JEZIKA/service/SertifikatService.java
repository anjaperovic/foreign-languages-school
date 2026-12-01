/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import njt.SKOLA_STRANIH_JEZIKA.dto.SertifikatDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import njt.SKOLA_STRANIH_JEZIKA.mapper.SertifikatMapper;
import njt.SKOLA_STRANIH_JEZIKA.repository.SertifikatRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SertifikatService {

    private final SertifikatRepository sertifikatRepository;
    private final SertifikatMapper sertifikatMapper;

    public SertifikatService(SertifikatRepository sertifikatRepository, SertifikatMapper sertifikatMapper) {
        this.sertifikatRepository = sertifikatRepository;
        this.sertifikatMapper = sertifikatMapper;
    }

    public List<SertifikatDto> findAll() {
        List<Sertifikat> sertifikati = sertifikatRepository.findAll();
        return sertifikati.stream()
                .map(sertifikatMapper::toDto)
                .collect(Collectors.toList());
    }

    public SertifikatDto findById(Long id) {
        Sertifikat sertifikat = sertifikatRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sertifikat nije pronađen."));
        return sertifikatMapper.toDto(sertifikat);
    }
}