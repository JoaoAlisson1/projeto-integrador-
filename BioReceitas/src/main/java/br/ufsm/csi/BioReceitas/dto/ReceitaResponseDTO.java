package br.ufsm.csi.BioReceitas.dto;

import br.ufsm.csi.BioReceitas.model.enums.StatusReceita;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ReceitaResponseDTO {

    private UUID id;
    private String nome;
    private String descricao;
    private String modoPreparo;
    private String modoAplicacao;
    private String intervaloAplicacao;
    private String observacoes;
    private StatusReceita statusReceita;
    private LocalDateTime dataCriacao;

    private String nomeUsuario;
    private List<CulturaResponseDTO> culturas;
    private List<PragaResponseDTO> pragas;
    private List<DoencaResponseDTO> doencas;
    private List<ReceitaBioinsumoResponseDTO> bioinsumos;
}
