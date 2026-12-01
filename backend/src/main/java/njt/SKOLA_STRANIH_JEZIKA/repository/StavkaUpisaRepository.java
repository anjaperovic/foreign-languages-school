/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.repository;

import njt.SKOLA_STRANIH_JEZIKA.entity.StavkaUpisa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StavkaUpisaRepository extends JpaRepository<StavkaUpisa, Long> {
    List<StavkaUpisa> findByUpisId(Long upisId);
}
