package br.ufsm.csi.BioReceitas.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CulturaResponseDTO {
    private UUID id;
    private String nome;
    private String nomeCientifico;
    private String categoria;
}
