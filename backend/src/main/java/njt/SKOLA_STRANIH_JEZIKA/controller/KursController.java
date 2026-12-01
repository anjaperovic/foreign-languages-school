/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.dto.KursDto;
import njt.SKOLA_STRANIH_JEZIKA.service.KursService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity; // Uvezi ResponseEntity
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kursevi")
@CrossOrigin(origins = "http://localhost:3000")
public class KursController {

    private final KursService kursService;

    @Autowired
    public KursController(KursService kursService) {
        this.kursService = kursService;
    }

    @GetMapping
    public List<KursDto> getAll(@RequestParam(required = false) Long jezikId) {
        if (jezikId != null) {
            return kursService.findByJezikId(jezikId);
        }
        return kursService.findAll();
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<KursDto> getById(@PathVariable Long id) {
        try {
            KursDto kursDto = kursService.findById(id); 
            if (kursDto != null) {
                return ResponseEntity.ok(kursDto);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public KursDto create(@RequestBody KursDto dto) {
        return kursService.save(dto);
    }
}