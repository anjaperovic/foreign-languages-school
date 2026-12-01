/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.StudentDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Student;
import njt.SKOLA_STRANIH_JEZIKA.entity.Grad;
import njt.SKOLA_STRANIH_JEZIKA.mapper.StudentMapper;
import njt.SKOLA_STRANIH_JEZIKA.repository.StudentRepository;
import njt.SKOLA_STRANIH_JEZIKA.repository.GradRepository; 
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {
    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;
    private final GradRepository gradRepository; 

    // 2. DODAJ GA U KONSTRUKTOR
    public StudentService(StudentRepository studentRepository, StudentMapper studentMapper, GradRepository gradRepository) {
        this.studentRepository = studentRepository;
        this.studentMapper = studentMapper;
        this.gradRepository = gradRepository;
    }

    public List<StudentDto> findAll() {
        return studentRepository.findAll().stream()
                .map(studentMapper::toDto)
                .collect(Collectors.toList());
    }

  
    @Transactional
    public StudentDto save(StudentDto dto) {
        Grad grad = gradRepository.findById(dto.getGradId())
                .orElseThrow(() -> new RuntimeException("Grad nije pronađen."));

        // DTO u entitet
        Student entity = studentMapper.toEntity(dto);

        entity.setGrad(grad);

        Student saved = studentRepository.save(entity);
 
        return studentMapper.toDto(saved);
    }
}