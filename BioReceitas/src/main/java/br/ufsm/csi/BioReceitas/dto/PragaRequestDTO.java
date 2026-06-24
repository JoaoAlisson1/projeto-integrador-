package br.ufsm.csi.BioReceitas.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PragaRequestDTO {

    @NotBlank(message = "O nome da praga é obrigatório")
    private String nome;

    private String nomeCientifico;

    @NotBlank(message = "O tipo da praga é obrigatório (ex: Inseto, Ácaro)")
    private String tipo;
}
