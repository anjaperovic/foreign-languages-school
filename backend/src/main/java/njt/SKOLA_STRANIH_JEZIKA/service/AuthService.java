/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.service;

/**
 *
 * @author anjap
 */


import jakarta.transaction.Transactional;
import njt.SKOLA_STRANIH_JEZIKA.dto.auth.AuthRequest;
import njt.SKOLA_STRANIH_JEZIKA.dto.auth.AuthResponse;
import njt.SKOLA_STRANIH_JEZIKA.dto.auth.RegisterRequest;
import njt.SKOLA_STRANIH_JEZIKA.dto.UserDto;
import njt.SKOLA_STRANIH_JEZIKA.entity.Student;
import njt.SKOLA_STRANIH_JEZIKA.entity.Korisnik;
import njt.SKOLA_STRANIH_JEZIKA.entity.Uloga;
import njt.SKOLA_STRANIH_JEZIKA.repository.StudentRepository;
import njt.SKOLA_STRANIH_JEZIKA.repository.KorisnikRepository;
import njt.SKOLA_STRANIH_JEZIKA.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.InternalAuthenticationServiceException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authManager;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final KorisnikRepository korisnikRepository;
    private final StudentRepository studentRepository;

    public AuthService(AuthenticationManager authManager, JwtService jwtService, 
                       PasswordEncoder passwordEncoder, KorisnikRepository korisnikRepository, 
                       StudentRepository studentRepository) {
        this.authManager = authManager;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
        this.korisnikRepository = korisnikRepository;
        this.studentRepository = studentRepository;
    }

    @Transactional
    public UserDto register(RegisterRequest req) throws Exception {
        // Provera da li korisničko ime već postoji preko našeg univerzalnog repozitorijuma
        if (korisnikRepository.findByUsername(req.getKorisnickoIme()) != null) {
            throw new Exception("Korisničko ime je zauzeto.");
        }

        // Kreiranje novog studenta
        Student s = new Student();
        s.setIme(req.getIme());
        s.setPrezime(req.getPrezime());
        s.setKorisnickoIme(req.getKorisnickoIme());
        s.setLozinka(passwordEncoder.encode(req.getLozinka())); // Heširanje lozinke
        s.setUloga(Uloga.STUDENT);

        studentRepository.save(s);

        return new UserDto(s.getId(), s.getKorisnickoIme());
    }

    public AuthResponse login(AuthRequest req) {
        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getKorisnickoIme(), req.getLozinka())
        );

        UserDetails userDetails = (UserDetails) auth.getPrincipal();

        Korisnik me = korisnikRepository.findByUsername(req.getKorisnickoIme());
        if (me == null) {
            throw new InternalAuthenticationServiceException("Profil nije pronađen nakon autentifikacije.");
        }
        
        String stringRole = me.getRole().name();
        
        String token = jwtService.generateTokenWithId(
            me.getId(),
            me.getUsername(),
            stringRole
    );
        

        UserDto userDto = new UserDto(me.getId(), me.getUsername());

        return new AuthResponse(token, userDto);
    }
}
