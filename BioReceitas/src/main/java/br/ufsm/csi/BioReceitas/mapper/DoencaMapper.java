package br.ufsm.csi.BioReceitas.mapper;

import br.ufsm.csi.BioReceitas.dto.DoencaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.DoencaResponseDTO;
import br.ufsm.csi.BioReceitas.model.Doenca;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class DoencaMapper {

    public static Doenca toEntity(DoencaRequestDTO dto) {

        Doenca doenca = new Doenca();
        doenca.setNome(dto.getNome());
        doenca.setAgenteCausal(dto.getAgenteCausal());
        doenca.setDescricao(dto.getDescricao());

        return doenca;
    }


    public static DoencaResponseDTO toDTO(Doenca doenca) {
        return new DoencaResponseDTO(
                doenca.getId(),
                doenca.getNome(),
                doenca.getAgenteCausal(),
                doenca.getDescricao()
        );
    }

    public static List<DoencaResponseDTO> toDTOList(List<Doenca> doencas) {
        if (doencas == null) return new ArrayList<>();

        return doencas.stream().map(DoencaMapper::toDTO).collect(Collectors.toList());
    }
}
