package br.ufsm.csi.BioReceitas.dto;

import br.ufsm.csi.BioReceitas.model.enums.StatusReceita;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ReceitaRequestDTO {

    @NotBlank(message = "O nome da receita é obrigatório")
    private String nome;
    private String descricao;
    private String modoPreparo;
    private String modoAplicacao;
    private String intervaloAplicacao;
    private String observacoes;
    private StatusReceita statusReceita;
    private UUID usuarioId;

    private List<UUID> idsCulturas;
    private List<UUID> idsPragas;
    private List<UUID> idsDoencas;

    // Lista de objetos específicos para os bioinsumos e suas quantidades
    private List<ReceitaBioinsumoRequestDTO> bioinsumos;

}
