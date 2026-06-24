package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.ReceitaBioinsumo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReceitaBioinsumoRepository extends JpaRepository<ReceitaBioinsumo, Long> {

    List<ReceitaBioinsumo> findByReceitaId(java.util.UUID receitaId);
}
