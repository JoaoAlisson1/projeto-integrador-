package br.ufsm.csi.BioReceitas.mapper;

import br.ufsm.csi.BioReceitas.dto.ReceitaBioinsumoResponseDTO;
import br.ufsm.csi.BioReceitas.dto.ReceitaRequestDTO;
import br.ufsm.csi.BioReceitas.dto.ReceitaResponseDTO;
import br.ufsm.csi.BioReceitas.model.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class ReceitaMapper {

    // Converte a Entidade para o ResponseDTO
    public static ReceitaResponseDTO toDTO(Receita receita) {
        if (receita == null) return null;

        ReceitaResponseDTO dto = new ReceitaResponseDTO();
        dto.setId(receita.getId());
        dto.setNome(receita.getNome());
        dto.setDescricao(receita.getDescricao());
        dto.setModoPreparo(receita.getModoPreparo());
        dto.setModoAplicacao(receita.getModoAplicacao());
        dto.setIntervaloAplicacao(receita.getIntervaloAplicacao());
        dto.setObservacoes(receita.getObservacoes());
        dto.setStatusReceita(receita.getStatusReceita());
        dto.setDataCriacao(receita.getDataCriacao());

        if (receita.getUsuario() != null) {
            dto.setNomeUsuario(receita.getUsuario().getNome());
        } else {
            dto.setNomeUsuario("Sem Autor (Modo de Teste)");
        }

        // Mapeia os relacionamentos ManyToMany usando os mappers
        dto.setCulturas(CulturaMapper.toDTOList(receita.getCulturas()));
        dto.setPragas(PragaMapper.toDTOList(receita.getPragas()));
        dto.setDoencas(DoencaMapper.toDTOList(receita.getDoencas()));

        // Mapeia a lista de bioinsumos (Entidade Associativa -> DTO)
        if (receita.getBioinsumos() != null) {
            dto.setBioinsumos(receita.getBioinsumos().stream()
                    .map(ReceitaMapper::toReceitaBioinsumoDTO)
                    .collect(Collectors.toList()));
        }

        return dto;
    }

    // Metodo auxiliar para converter o item da lista de bioinsumos
    private static ReceitaBioinsumoResponseDTO toReceitaBioinsumoDTO(ReceitaBioinsumo rb) {
        return new ReceitaBioinsumoResponseDTO(
                rb.getQuantidade(),
                rb.getUnidade(),
                rb.getBioinsumo().getId(),
                rb.getBioinsumo().getNome(),
                rb.getBioinsumo().getTipo()
        );
    }

    //  Converte o RequestDTO para Entidade (Para Salvar)
    public static Receita toEntity(ReceitaRequestDTO dto) {
        if (dto == null) return null;

        Receita receita = new Receita();
        receita.setNome(dto.getNome());
        receita.setDescricao(dto.getDescricao());
        receita.setModoPreparo(dto.getModoPreparo());
        receita.setModoAplicacao(dto.getModoAplicacao());
        receita.setIntervaloAplicacao(dto.getIntervaloAplicacao());
        receita.setObservacoes(dto.getObservacoes());
        receita.setStatusReceita(dto.getStatusReceita());

        // As listas de objetos (Culturas, Pragas, Bioinsumos) serão
        // populadas no Service buscando pelos IDs do DTO.

        return receita;
    }

    public static List<ReceitaResponseDTO> toDTOList(List<Receita> receitas) {
        if (receitas == null) return new ArrayList<>();
        return receitas.stream().map(ReceitaMapper::toDTO).collect(Collectors.toList());
    }
}
