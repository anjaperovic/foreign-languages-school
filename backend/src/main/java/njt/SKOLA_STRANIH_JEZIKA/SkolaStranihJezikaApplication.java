/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA;

import njt.SKOLA_STRANIH_JEZIKA.entity.Profesor;
import njt.SKOLA_STRANIH_JEZIKA.entity.Uloga;
import njt.SKOLA_STRANIH_JEZIKA.repository.ProfesorRepository; // Uvozimo ispravan repozitorijum
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class SkolaStranihJezikaApplication {

    public static void main(String[] args) {
        SpringApplication.run(SkolaStranihJezikaApplication.class, args);
    }

    @Bean
    public CommandLineRunner initProfesori(ProfesorRepository profesorRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            String[][] profesoriPodaci = {
                {"jelena_profesor", "Jelena", "Markovic"},
                {"milica_profesor", "Milica", "Petrovic"},
                {"nikola_profesor", "Nikola", "Jovanovic"},
                {"dušan_profesor", "Dusan", "Tadic"},
                {"anja_profesor", "Anja", "Popovic"},
                {"marija_profesor", "Marija", "Ilic"},
                {"stefan_profesor", "Stefan", "Simic"},
                {"ivana_profesor", "Ivana", "Nikolic"}
            };

            for (int i = 0; i < profesoriPodaci.length; i++) {
                String korisnickoIme = profesoriPodaci[i][0];
                String ime = profesoriPodaci[i][1];
                String prezime = profesoriPodaci[i][2];

                // Koristimo ispravnu metodu iz tvog ProfesorRepository-ja koja vraća Optional
                if (profesorRepository.findByKorisnickoIme(korisnickoIme).isEmpty()) {
                    Profesor profesor = new Profesor(); // Sada je ispravno Profesor!
                    profesor.setIme(ime);
                    profesor.setPrezime(prezime);
                    profesor.setKorisnickoIme(korisnickoIme);
                    
                    // Postavljanje šifre: profesor1, profesor2...
                    String cistaLozinka = korisnickoIme + "123"; 
                    profesor.setLozinka(passwordEncoder.encode(cistaLozinka));
                    
                    profesor.setUloga(Uloga.PROFESOR); 

                    // JpaRepository ima ugrađenu .save() metodu, tako da ovde nema crvenila
                    profesorRepository.save(profesor);
                    
                    System.out.println("--- DIAGNOSTIC: Kreiran profesor: " + korisnickoIme + " sa lozinkom: " + cistaLozinka);
                }
            }
        };
    }
}