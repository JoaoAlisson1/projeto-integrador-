package br.ufsm.csi.BioReceitas.mapper;

import br.ufsm.csi.BioReceitas.dto.BioinsumoRequestDTO;
import br.ufsm.csi.BioReceitas.dto.BioinsumoResponseDTO;
import br.ufsm.csi.BioReceitas.model.Bioinsumo;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class BioinsumoMapper {

    // Converte DTO de Entrada para Entidade (Cadastro/Edição)
    public static Bioinsumo toEntity(BioinsumoRequestDTO dto) {
        if (dto == null) return null;

        Bioinsumo bioinsumo = new Bioinsumo();
        bioinsumo.setNome(dto.getNome());
        bioinsumo.setDescricao(dto.getDescricao());
        bioinsumo.setTipo(dto.getTipo());

        return bioinsumo;
    }

    // Converte Entidade para DTO de Saída
    public static BioinsumoResponseDTO toDTO(Bioinsumo bioinsumo) {
        if (bioinsumo == null) return null;

        return new BioinsumoResponseDTO(
                bioinsumo.getId(),
                bioinsumo.getNome(),
                bioinsumo.getDescricao(),
                bioinsumo.getTipo()
        );
    }

    // Converte uma Lista de Entidades para Lista de DTOs
    public static List<BioinsumoResponseDTO> toDTOList(List<Bioinsumo> bioinsumos) {
        if (bioinsumos == null) return new ArrayList<>();

        return bioinsumos.stream().map(BioinsumoMapper::toDTO).collect(Collectors.toList());
    }
}
