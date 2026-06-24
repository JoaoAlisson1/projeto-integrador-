package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.Receita;
import br.ufsm.csi.BioReceitas.model.enums.StatusReceita;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ReceitaRepository extends JpaRepository<Receita, UUID> {


    List<Receita> findByNomeContainingIgnoreCase(String nome);

    List<Receita> findByStatusReceita(StatusReceita status);

    List<Receita> findByUsuarioId(UUID usuarioId);

    List<Receita> findByCulturasId(UUID culturaId);

    List<Receita> findByPragasId(UUID pragaId);
}
