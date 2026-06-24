package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.Doenca;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DoencaRepository extends JpaRepository<Doenca, UUID> {

    List<Doenca> findByNomeContainingIgnoreCase(String nome);

    List<Doenca> findByAgenteCausalContainingIgnoreCase(String agenteCausal);
}
