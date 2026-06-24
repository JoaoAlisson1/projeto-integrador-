package br.ufsm.csi.BioReceitas.mapper;

import br.ufsm.csi.BioReceitas.dto.PragaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.PragaResponseDTO;
import br.ufsm.csi.BioReceitas.model.Praga;

import java.util.List;
import java.util.stream.Collectors;

public class PragaMapper {

    public static Praga toEntity(PragaRequestDTO dto) {


        Praga praga = new Praga();
        praga.setNome(dto.getNome());
        praga.setNomeCientifico(dto.getNomeCientifico());
        praga.setTipo(dto.getTipo());

        return praga;
    }

    public static PragaResponseDTO toDTO(Praga praga) {
        return new PragaResponseDTO(
                praga.getId(),
                praga.getNome(),
                praga.getNomeCientifico(),
                praga.getTipo()
        );
    }

    // Converte uma Lista de Entidades para uma Lista de DTOs
    public static List<PragaResponseDTO> toDTOList(List<Praga> pragas) {
        if (pragas == null) return null;

        return pragas.stream().map(PragaMapper::toDTO).collect(Collectors.toList());
    }
}
