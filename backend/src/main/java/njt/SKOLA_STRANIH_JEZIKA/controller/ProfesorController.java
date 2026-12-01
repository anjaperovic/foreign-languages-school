/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.dto.ProfesorDto;
import njt.SKOLA_STRANIH_JEZIKA.service.ProfesorService;
import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/profesori")
@CrossOrigin(origins = "http://localhost:3000")
public class ProfesorController {

    private final ProfesorService profesorService;

    public ProfesorController(ProfesorService profesorService) {
        this.profesorService = profesorService;
    }

    @GetMapping
    public List<ProfesorDto> getAll() {
        return profesorService.findAll();
    }

    @GetMapping("/{id}")
    public ProfesorDto getOne(@PathVariable Long id) {
        return profesorService.findById(id);
    }

    @PostMapping
    public ProfesorDto create(@RequestBody ProfesorDto dto) {
        return profesorService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        profesorService.deleteById(id);
    }
    @GetMapping("/{id}/sertifikati")
    public List<Sertifikat> getSertifikatiProfesora(@PathVariable Long id) {
        return profesorService.findById(id).getSertifikati();
}
}
