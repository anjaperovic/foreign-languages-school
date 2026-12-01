/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import njt.SKOLA_STRANIH_JEZIKA.repository.SertifikatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sertifikati")
@CrossOrigin(origins = "http://localhost:3000")
public class SertifikatController {

    private final SertifikatRepository sertifikatRepository;

    @Autowired
    public SertifikatController(SertifikatRepository sertifikatRepository) {
        this.sertifikatRepository = sertifikatRepository;
    }

    @GetMapping
    public List<Sertifikat> getAll() {
        return sertifikatRepository.findAll();
    }

    @PostMapping
    public Sertifikat create(@RequestBody Sertifikat sertifikat) {
        return sertifikatRepository.save(sertifikat);
    }
}
