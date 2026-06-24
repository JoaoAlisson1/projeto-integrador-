package br.ufsm.csi.BioReceitas.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CulturaRequestDTO {

    @NotBlank(message = "O nome da cultura é obrigatório")
    private String nome;

    private String nomeCientifico;

    @NotBlank(message = "A categoria é obrigatória")
    private String categoria;
}
