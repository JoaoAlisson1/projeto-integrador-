package br.ufsm.csi.BioReceitas.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BioinsumoRequestDTO {

    @NotBlank(message = "O nome do bioinsumo é obrigatório")
    private String nome;

    private String descricao;

    @NotBlank(message = "O tipo é obrigatório (ex: Fertilizante, Defensivo)")
    private String tipo;
}
