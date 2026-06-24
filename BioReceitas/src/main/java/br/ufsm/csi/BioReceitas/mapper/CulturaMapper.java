package br.ufsm.csi.BioReceitas.mapper;

import br.ufsm.csi.BioReceitas.dto.CulturaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.CulturaResponseDTO;
import br.ufsm.csi.BioReceitas.model.Cultura;


import java.util.List;
import java.util.stream.Collectors;

public class CulturaMapper {

    public static Cultura toEntity(CulturaRequestDTO dto) {
        Cultura cultura = new Cultura();
        cultura.setNome(dto.getNome());
        cultura.setNomeCientifico(dto.getNomeCientifico());
        cultura.setCategoria(dto.getCategoria());

        return cultura;
    }

    public static CulturaResponseDTO toDTO(Cultura cultura) {
        return new CulturaResponseDTO(
                cultura.getId(),
                cultura.getNome(),
                cultura.getNomeCientifico(),
                cultura.getCategoria()
        );
    }

    // Converte uma Lista de Entidades para uma Lista de DTOs
    public static List<CulturaResponseDTO> toDTOList(List<Cultura> culturas) {
        if (culturas == null) return null;

        return culturas.stream().map(CulturaMapper::toDTO).collect(Collectors.toList());
    }
}
