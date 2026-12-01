/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.dto.JezikDto;
import njt.SKOLA_STRANIH_JEZIKA.service.JezikService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jezici")
@CrossOrigin(origins = "http://localhost:3000")
public class JezikController {

    private final JezikService jezikService;

    @Autowired
    public JezikController(JezikService jezikService) {
        this.jezikService = jezikService;
    }

    @GetMapping
    public List<JezikDto> getAll() {
        return jezikService.findAll();
    }

    @PostMapping
    public JezikDto create(@RequestBody JezikDto dto) {
        return jezikService.save(dto);
    }
}