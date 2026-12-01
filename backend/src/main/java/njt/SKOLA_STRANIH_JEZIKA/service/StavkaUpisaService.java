/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

import njt.SKOLA_STRANIH_JEZIKA.entity.StavkaUpisa;
import njt.SKOLA_STRANIH_JEZIKA.repository.StavkaUpisaRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StavkaUpisaService {

    private final StavkaUpisaRepository repository;

    public StavkaUpisaService(StavkaUpisaRepository repository) {
        this.repository = repository;
    }

    public List<StavkaUpisa> getAllByUpis(Long upisId) {
        return repository.findByUpisId(upisId);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
    
    public StavkaUpisa updateStatus(Long id, String noviStatus) {
        StavkaUpisa stavka = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Stavka nije pronađena"));
        stavka.setRucniStatus(noviStatus);
        return repository.save(stavka);
    }
}