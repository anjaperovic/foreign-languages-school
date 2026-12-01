/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import njt.SKOLA_STRANIH_JEZIKA.entity.Korisnik;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {
    
    private static final Logger logger = LoggerFactory.getLogger(JwtAuthFilter.class);

    private final JwtService jwtService; 
    private final AppUserDetailsService userDetailsService; 

    public JwtAuthFilter(JwtService jwtService, AppUserDetailsService userDetailsService) {
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
     
        String authHeader = req.getHeader("Authorization");

        // Ako zaglavlje ne postoji ili ne počinje sa "Bearer ", filter propušta zahtev dalje bez provere
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            chain.doFilter(req, res); 
            return; 
        }

        //(sklanjamo prvih 7 karaktera: "Bearer ")
        String token = authHeader.substring(7); 
        String username = null;

        try {
            username = jwtService.extractUsername(token);
        } catch (Exception e) {
            logger.warn("JWT Token greška pri parsiranju: {}", e.getMessage());
            chain.doFilter(req, res); 
            return;
        }

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            
            UserDetails userDetails = userDetailsService.loadUserByUsername(username);

            if (jwtService.validateToken(token, userDetails)) {
                
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                    userDetails,
                    null,
                    userDetails.getAuthorities()
                );
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(req));
                
                SecurityContextHolder.getContext().setAuthentication(authToken);
                logger.info("Korisnik '{}' uspešno autentifikovan preko JWT-a.", username);
            } 
        }

        chain.doFilter(req, res);
    }
}
