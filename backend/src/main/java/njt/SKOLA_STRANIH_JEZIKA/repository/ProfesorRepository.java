/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.repository;

import java.util.List;
import java.util.Optional;
import njt.SKOLA_STRANIH_JEZIKA.entity.Profesor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ProfesorRepository extends JpaRepository<Profesor, Long> {
    Optional<Profesor> findByKorisnickoIme(String korisnickoIme);
    //@Query("SELECT DISTINCT p FROM Profesor p JOIN p.sertifikati s WHERE s.jezikId = :jezikId")
    //List<Profesor> findProfesoriByJezik(@Param("jezikId") Long jezikId);
}