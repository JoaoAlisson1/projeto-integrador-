package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, UUID> {

    Optional <Usuario> findUsuarioById(UUID id);

    Optional<Usuario> findByEmail(String email);

    boolean existsByEmail(String email);

}
