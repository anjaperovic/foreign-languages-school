/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.repository;


import java.util.List;
import njt.SKOLA_STRANIH_JEZIKA.entity.Kurs;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
/**
 *
 * @author anjap
 */
@Repository
public interface KursRepository extends JpaRepository<Kurs, Long> {
    List<Kurs> findByJezikId(Long jezikId);
}
