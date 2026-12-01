/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.repository;

import njt.SKOLA_STRANIH_JEZIKA.entity.Sertifikat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SertifikatRepository extends JpaRepository<Sertifikat, Long> {
}
