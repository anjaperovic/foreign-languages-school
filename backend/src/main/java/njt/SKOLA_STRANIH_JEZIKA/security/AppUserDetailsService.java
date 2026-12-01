/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.security;

import njt.SKOLA_STRANIH_JEZIKA.entity.Korisnik; 
import njt.SKOLA_STRANIH_JEZIKA.repository.KorisnikRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppUserDetailsService implements UserDetailsService {

    private final KorisnikRepository korisnikRepository;

    public AppUserDetailsService(KorisnikRepository korisnikRepository) {
        this.korisnikRepository = korisnikRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        
        Korisnik k = korisnikRepository.findByUsername(username);
        
        if (k == null) {
            throw new UsernameNotFoundException("Korisnik '" + username + "' nije pronađen.");
        }
        
        return new org.springframework.security.core.userdetails.User(
                k.getUsername(),
                k.getPasswordHash(),
                k.isEnabled(), 
                true,          
                true,          
                true,          
                List.of(new SimpleGrantedAuthority("ROLE_" + k.getRole().name()))
        );
    }
}
