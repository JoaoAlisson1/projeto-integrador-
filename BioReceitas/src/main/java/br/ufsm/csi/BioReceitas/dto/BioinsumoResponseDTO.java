package br.ufsm.csi.BioReceitas.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class BioinsumoResponseDTO {

    private UUID id;
    private String nome;
    private String descricao;
    private String tipo;
}
