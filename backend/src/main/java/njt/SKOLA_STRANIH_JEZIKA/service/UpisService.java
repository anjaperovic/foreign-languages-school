/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */package njt.SKOLA_STRANIH_JEZIKA.service;

import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.StavkaUpisaDto;
import njt.SKOLA_STRANIH_JEZIKA.dto.UpisDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.*;
import njt.SKOLA_STRANIH_JEZIKA.repository.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UpisService {

    private final UpisRepository upisRepository;
    private final StudentRepository studentRepository;
    private final KursRepository kursRepository;
    private final ProfesorRepository profesorRepository;

    public UpisService(UpisRepository upisRepository, StudentRepository studentRepository, 
                       KursRepository kursRepository, ProfesorRepository profesorRepository) {
        this.upisRepository = upisRepository;
        this.studentRepository = studentRepository;
        this.kursRepository = kursRepository;
        this.profesorRepository = profesorRepository;
    }
    
    private int getLevelWeight(String text) {
    if (text.contains("C2")) return 6;
    if (text.contains("C1")) return 5;
    if (text.contains("B2")) return 4;
    if (text.contains("B1")) return 3;
    if (text.contains("A2")) return 2;
    if (text.contains("A1")) return 1;
    return 0; 
}

@Transactional
public Upis save(UpisDto dto) {
    Student student = studentRepository.findById(dto.getStudentId())
            .orElseThrow(() -> new RuntimeException("Student nije pronađen."));

    Upis upis = new Upis();
    upis.setStudent(student);
    upis.setDatumUpisa(dto.getDatumUpisa());

    List<StavkaUpisa> stavkeEntiteti = new ArrayList<>();

    for (StavkaUpisaDto stavkaDto : dto.getStavke()) {
        Kurs kurs = kursRepository.findById(stavkaDto.getKursId())
                .orElseThrow(() -> new RuntimeException("Kurs nije pronađen."));

        Profesor profesor = profesorRepository.findById(stavkaDto.getProfesorId())
                .orElseThrow(() -> new RuntimeException("Profesor nije pronađen."));

        // 1. PROVERA JEZIKA
        String jezikKursa = kurs.getJezik().getNaziv().toLowerCase();
        boolean imaJezik = profesor.getSertifikati().stream()
                .anyMatch(s -> s.getNaziv().toLowerCase().contains(jezikKursa));

        if (!imaJezik) {
            throw new RuntimeException("Profesor " + profesor.getIme() + " nema sertifikat za jezik: " + kurs.getJezik().getNaziv());
        }

        // 2. PROVERA NIVOA
        int nivoKursa = getLevelWeight(kurs.getNaziv());
        
        int najvisiNivoProfesora = profesor.getSertifikati().stream()
                .filter(s -> s.getNaziv().toLowerCase().contains(jezikKursa))
                .mapToInt(s -> getLevelWeight(s.getNaziv()))
                .max()
                .orElse(0);

        if (najvisiNivoProfesora < nivoKursa) {
            throw new RuntimeException("Profesor " + profesor.getIme() + " nema dovoljno visok nivo sertifikata za kurs " + kurs.getNaziv());
        }

        StavkaUpisa stavka = new StavkaUpisa();
        stavka.setKurs(kurs);
        stavka.setProfesor(profesor);
        stavka.setRucniStatus(stavkaDto.getStatus());  

        stavkeEntiteti.add(stavka);
    }

    upis.setStavke(stavkeEntiteti);
    return upisRepository.save(upis);
}
}