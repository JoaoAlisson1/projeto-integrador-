package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.Praga;
import org.hibernate.validator.cfg.defs.UUIDDef;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PragaRepository extends JpaRepository<Praga, UUID> {

    List<Praga> findByNomeContainingIgnoreCase(String nome);

    List<Praga> findByTipoIgnoreCase(String tipo);
}
