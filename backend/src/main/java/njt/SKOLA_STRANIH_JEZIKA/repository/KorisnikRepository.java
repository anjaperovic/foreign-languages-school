/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.repository;

import java.util.Optional;
import njt.SKOLA_STRANIH_JEZIKA.entity.Student;
import njt.SKOLA_STRANIH_JEZIKA.entity.Profesor; // Otkomentariši kad uvezeš Profesora
import njt.SKOLA_STRANIH_JEZIKA.entity.Korisnik;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

@Repository
public class KorisnikRepository {

    private final StudentRepository studentRepository;
    private final ProfesorRepository profesorRepository;

    @Autowired
    public KorisnikRepository(StudentRepository studentRepository, ProfesorRepository profesorRepository) {
        this.studentRepository = studentRepository;
        this.profesorRepository = profesorRepository;
    }

    public Korisnik findByUsername(String username) {
        // 1. Tražimo prvo među studentima (sa malim 's' jer pozivamo injektovani repozitorijum)
        // Pomoću .orElse(null) otpakujemo Optional!
        Student student = studentRepository.findByKorisnickoIme(username).orElse(null);
        
        if (student != null) {
            return new Korisnik(student);
        }

        // 2. Tražimo među profesorima 
        
        Profesor profesor = profesorRepository.findByKorisnickoIme(username).orElse(null);
        if (profesor != null) {
            return new Korisnik(profesor);
        }
        

        return null; // Korisnik ne postoji nigde
    }
}
