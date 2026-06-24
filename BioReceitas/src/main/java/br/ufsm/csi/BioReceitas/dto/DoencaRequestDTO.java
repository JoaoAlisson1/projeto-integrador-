package br.ufsm.csi.BioReceitas.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DoencaRequestDTO {

    @NotBlank(message = "O nome da doença é obrigatório")
    private String nome;

    @NotBlank(message = "O agente causal é obrigatório (ex: Fungo, Bactéria)")
    private String agenteCausal;

    private String descricao;
}
