package br.ufsm.csi.BioReceitas.repository;

import br.ufsm.csi.BioReceitas.model.Bioinsumo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface BioinsumoRepository extends JpaRepository<Bioinsumo, UUID> {

    List<Bioinsumo> findByNomeContainingIgnoreCase(String nome);

    List<Bioinsumo> findByTipoIgnoreCase(String tipo);
}
