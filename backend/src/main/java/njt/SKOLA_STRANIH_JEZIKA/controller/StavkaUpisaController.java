/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.controller;

import njt.SKOLA_STRANIH_JEZIKA.entity.StavkaUpisa;
import njt.SKOLA_STRANIH_JEZIKA.service.StavkaUpisaService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/stavke-upisa")
@CrossOrigin(origins = "http://localhost:3000")
public class StavkaUpisaController {

    private final StavkaUpisaService service;

    public StavkaUpisaController(StavkaUpisaService service) {
        this.service = service;
    }

    @GetMapping("/upis/{upisId}")
    public List<StavkaUpisa> getStavkeZaUpis(@PathVariable Long upisId) {
        return service.getAllByUpis(upisId);
    }

    @PatchMapping("/{id}/status")
    public StavkaUpisa promeniStatus(@PathVariable Long id, @RequestParam String status) {
        return service.updateStatus(id, status);
    }

    @DeleteMapping("/{id}")
    public void obrisiStavku(@PathVariable Long id) {
        service.delete(id);
    }
}