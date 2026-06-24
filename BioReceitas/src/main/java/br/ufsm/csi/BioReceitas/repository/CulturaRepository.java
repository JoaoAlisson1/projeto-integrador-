package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.Cultura;
import br.ufsm.csi.BioReceitas.model.Receita;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface CulturaRepository extends JpaRepository<Cultura, UUID> {

    List<Cultura> findByNomeContainingIgnoreCase(String nome);
}
