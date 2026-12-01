/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.dto.GradDto;
import njt.SKOLA_STRANIH_JEZIKA.service.GradService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gradovi")
@CrossOrigin(origins = "http://localhost:3000")
public class GradController {

    private final GradService gradService;

    @Autowired
    public GradController(GradService gradService) {
        this.gradService = gradService;
    }

    @GetMapping
    public List<GradDto> getAll() {
        return gradService.findAll();
    }

    @PostMapping
    public GradDto create(@RequestBody GradDto dto) {
        return gradService.save(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        gradService.deleteById(id);
    }
}