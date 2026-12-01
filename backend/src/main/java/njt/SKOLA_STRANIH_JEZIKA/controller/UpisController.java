/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.dto.UpisDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Upis;
import njt.SKOLA_STRANIH_JEZIKA.service.UpisService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/upisi")
@CrossOrigin(origins = "http://localhost:3000")
public class UpisController {

    private final UpisService upisService;

    public UpisController(UpisService upisService) {
        this.upisService = upisService;
    }

    @PostMapping
    public Upis create(@RequestBody UpisDto dto) {
        return upisService.save(dto);
    }
}